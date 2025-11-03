bookstore microservice

https://www.youtube.com/watch?v=I8cs8fJYF_w



nest new bookstore
nest generate app bookstore-api-gateway
nest generate app users
nest generate app books

npm i @nestjs/microservices

@MessagePattern (request / response communication) vs @EventPattern (Emit listen the event only)

nest generate module users --project bookstore-api-gateway
nest generate service users --project bookstore-api-gateway
nest generate controller users --project bookstore-api-gateway

// try to test 
-----------------------------------------
nest start bookstore-api-gateway --watch
-----------------------------------------

GET http://localhost:3000/users
--> Mock findAll response

from this gateway need create a ClientProxy to connect to UserService

-----------------------------------------
nest start users --watch
-----------------------------------------

nest generate resource books --project books
(select microservice method)

nest generate resource books --project bookstore-api-gateway
(select REST API)

-----------------------------------------
nest start books --watch
-----------------------------------------

GET http://localhost:3000/books
GET http://localhost:3000/books/1
POST http://localhost:3000/books
{
    
    "title": "What is your strength",
    "author": "Zidane",
    "rating": 7,
}

PUT http://localhost:3000/books/1
{
    "id": 1,
    "rating": 10,
}

/// ----- it good now, but u will notice the dto will be shared from apps/books with apps/bookstore-api-gateway, it will duplicate code
we need to redefine a library contract 

nest generate library contracts (libs prefix)
rm -rf /libs/contracts/src/*
mkdir libs/contracts/src/books
cp apps/books/src/books/dto/* libs/contracts/src/books