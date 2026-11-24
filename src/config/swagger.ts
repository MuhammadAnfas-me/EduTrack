import swaggerJSDoc from "swagger-jsdoc";

const options : swaggerJSDoc.Options = {
    definition : {
        openapi : "3.0.0",

        info : {
            title : "EduTrack API documentation",
            version : "1.0.0",
            description : "REST API Documentation for the EduTrack Student Managment System",
        }, 

        servers : [
            {
                url : "http://localhost:5000",
                description : "Local development server",
            }
        ]
    },

    apis : ['./src/docs/**/*.docs.ts']
}

export const swaggerSpec = swaggerJSDoc(options)