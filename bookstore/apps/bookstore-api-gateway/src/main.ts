import { NestContainer, NestFactory } from '@nestjs/core';
import { BookstoreApiGatewayModule } from './bookstore-api-gateway.module';
import { DebuggedProvider, DebuggedTree, SpelunkerModule } from 'nestjs-spelunker';
import { Dependencies, INestApplication, Logger, Type } from '@nestjs/common';

import fs from 'fs'
import { BooksModule } from './books/books.module';

// skip the GlobalModule skip ConfigHostModule
const getGlobalModules = (app: INestApplication) => {
  const modules = ((app as any).container as NestContainer).getModules()
  const modulesArray = Array.from(modules.values())
  const globalModules = modulesArray
    .filter((module) => module.isGlobal)
    .map((module) => module.metatype.name)

  return globalModules
}

// graph mode
const generateAppGraph = (app: INestApplication) => {
  // skip the ConfigHostModule
  const globalModules = getGlobalModules(app)
  const tree = SpelunkerModule.explore(app, {
    ignoreImports: [
      /.*ConfigModule$/i, 
      (moduleName) => globalModules.includes(moduleName)
    ]
  })

  const root = SpelunkerModule.graph(tree)
  const edges = SpelunkerModule.findGraphEdges(root)
  let graph = 'graph LR\n'
  edges.forEach(({from, to}) => {
    graph += `  ${from.module.name}-->${to.module.name}\n`
  })

  return graph

  // version 1
  // const tree = SpelunkerModule.explore(app)
  // const root = SpelunkerModule.graph(tree)
  // const edges = SpelunkerModule.findGraphEdges(root)

  // let graph = 'graph LR\n'
  // edges.forEach(({ from, to }) => {
  //   graph += `  ${from.module.name}-->${to.module.name}\n`
  // })

  // return graph;
}

const generateModuleProvidersGraph = async(rootModule: Type<any>)  => {
  const dependencies = await SpelunkerModule.debug(rootModule)

  let providerGraph = `graph LR\n`

  dependencies.forEach((module: DebuggedTree) => {
    const moduleItems = [...module.providers, ...module.controllers]
    moduleItems.forEach((moduleItem: DebuggedProvider) => {
      return moduleItem.dependencies.forEach((dependency: string) => {
        providerGraph +=  ` ${String(moduleItem.name)}-->${String(
          dependency,
        )}\n`
      })
    })
  })

  const generateSubgraph = (module: DebuggedTree) => {
    let subgraph =  ` subgraph ${module.name}\n`
    
    const innerItems = Array.from(
      new Set(
        [...module.providers, ...module.controllers, ...module.exports].map(
          (item:DebuggedProvider) => item.name
        )
      )
    )

    innerItems.forEach((itemName) => {
      subgraph += `   ${itemName}\n`
    })

    subgraph += ' end\n' 
    return subgraph
  }

  dependencies.forEach((module:DebuggedTree) => {
    providerGraph += generateSubgraph(module)
  })

  return providerGraph
}


async function bootstrap() {
  const app = await NestFactory.create(BookstoreApiGatewayModule); 
  const logger = new Logger("bootstrap")
  // logger.debug (SpelunkerModule.explore(app))

  // version 1,2
  // const graph = generateAppGraph(app)
  // fs.writeFileSync("app.modules.mmd", graph)
  // logger.debug(graph)

  // version 3: show subgraph 
  // const moduleGraph = await generateModuleGraph()
  // fs.writeFileSync('Books.module.mmd', moduleGraph)

  const moduleProvidersGraph = await generateModuleProvidersGraph(BookstoreApiGatewayModule)
  fs.writeFileSync('BookstoreApiGateway.providers.mmd', moduleProvidersGraph)
  logger.debug (SpelunkerModule.explore(app))

  await app.listen(process.env.port ?? 3000);
}
bootstrap();
