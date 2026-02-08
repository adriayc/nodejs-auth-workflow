AUTH WORKFLOW (Node.js, Express.js, MongoDB with Mongoose, JWT and Cookie )

* Get started with the app (Backend API) 
    - Initialize the project
        $ npm init
            > package name: (auth-workflow) ENTER
            > version: (1.0.0)
            > description: Auth Workflow API
            > entry point: (index.js) app.js
            > test command: ENTER
            > git repository: ENTER
            > keywords: ENTER
            > author: Adriano Ayala
            > license: (ISC) ENTER
            > Is this OK? (yes) yes
        $ npm init -y   // Initializes by default

        $ npm install               // Download and install dependencies (package)
        $ npm run start             // Run the app
        $ npm install && npm start  // Install dependencies and run the app 

    - Install dependencies
        + Express
            $ npm install express
            $ npm install express@4.16.2 // support for express-async-errors
        + Nodemon
            $ npm install --save-dev nodemon
        + Dotenv
            $ npm install dotenv
        + HTTP Status Codes
            $ npm i http-status-codes
        + ExpressJS Async Errors
            $ npm i express-async-errors // support for express@4.16.2
        + Mongoose
            $ npm install mongoose
        + JSON Web Token
            $ npm i jsonwebtoken
        + Bcrypt.js
            $ npm i bcryptjs
        + Morgan
            $ npm i morgan
        + Validator.js
            $ npm i validator
        + Cookie-Parser
            $ npm i cookie-parser
        + Express-Fileupload
            $ npm i express-fileupload
        + Nodemailer
            $ npm install nodemailer

        Security Packages
        + Express-Rate-Limiter
            $ npm i express-rate-limit
        + Helmet
            $ npm i helmet
        + Xss-Clean (DEPRECATED!!!)
            $ npm i xss-clean
        + Express-Mongo-Sanitize
            $ npm i express-mongo-sanitize
        + Cors
            $ npm i cors

    - Uninstall dependencies
        + Uninstall a single dependency
            $ npm uninstall {{PACKAGE-NAME}}
        + Uninstall a dev dependency
            $ npm uninstall {{PACKAGE_NAME}} --save-dev

* Postman
    - Create Workspace > Black workspace | Click 'Next' > Name: Ax2cDev | Select workspace type: Internal | Click 'Create'
        + Create New Collection > Blank Collection > Name: auth-workflow
            * Add a request > Name: Register User | POST: http://localhost:3000/api/v1/auth | Click 'Send'
    
    - Variables in this request > Globals
        > URL         http://localhost:3000/

    - Create a new Environment (Click 'No environment ▼' | 'Create Environment') [For this app!!!]
        > Replace 'New Environment' with 'Dev Environment'
            Variable: URL           Value: http://localhost:5000/api/v1

    - Remove Cookie (Cookies > token X)

    - HTTP request
        * Auth (Click '...' > Add folder | Name folder: Auth)
            + Register User
                > POST: {{URL}}/auth/register                       => Click 'Send'
                    > Body > Row > JSON
                        {
                            "name": "adriano",
                            "email": "adriano@mail.com",
                            "password": "adriano123"
                        }
                > POST: {{URL}}/auth/register                       => Click 'Send'
                    > Body > Row > JSON
                        {
                            "name": "daniela",
                            "email": "daniela@mail.com",
                            "password": "daniela123",
                            "role": "admin"
                        }
            + Login User
                > POST: {{URL}}/auth/login                          => Click 'Send'
                    > Body > Row > JSON
                        {
                            "email": "adriano@mail.com",
                            "password": "adriano123"
                        }
            + Logout User
                > GET: {{URL}}/auth/logout                          => Click 'Send'
            + Verify Email
                > POST: {{URL}}/auth/verify-email                   => Click 'Send'
                    > Body > Row > JSON
                        {
                            "verificationToken": "{{VERIFICATION_TOKEN}}",
                            "email": "adriano@mail.com"
                        }
            + Forgot Password
                > POST: {{URL}}/auth/forgot-password                => Click 'Send'
                    > Body > Row > JSON
                        {
                            "email": "adriano@mail.com"
                        }
            + Reset Password
                > POST: {{URL}}/auth/reset-password                 => Click 'Send'
                    > Body > Row > JSON
                        {
                            "token": "{{PASSWORD_TOKEN}}",
                            "email": "adriano@mail.com",
                            "password": "adriano1234"
                        }
                
        * User (Click '...' > Add folder | Name folder: User)
            + Get All Users
                > GET: {{URL}}/users                                => Click 'Send'
            + Get Single User
                > GET: {{URL}}/users/{{USER_ID}}                    => Click 'Send'
            + Show Current User
                > GET: {{URL}}/users/showMe                         => Click 'Send'
            + Update User
                > PATCH: {{URL}}/users/updateUser                   => Click 'Send'
                    > Body > Row > JSON
                        {
                            "name": "adriano updated",
                            "email": "adriano@mail.com"
                        }
            + Update User Password
                > PATCH: {{URL}}/users/updateUserPassword           => Click 'Send'
                    > Body > Row > JSON
                        {
                            "newPassword": "adriano1234",
                            "oldPassword": "adriano123"
                        }
        