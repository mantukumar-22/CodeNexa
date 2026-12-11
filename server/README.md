# CodeNexa Server

## Folder structure

```text
server/
|-- src/
|   |-- config/       # MongoDB and Redis connections
|   |-- controllers/  # Request and business logic
|   |-- middleware/   # Authentication and authorization
|   |-- model/        # Mongoose schemas
|   |-- routes/       # Express route definitions
|   `-- utils/        # Validators and Judge0 helpers
`-- src/index.js      # Application entry point
```

## API endpoints

Authentication:

- `POST /user/register`
- `POST /user/login`
- `POST /user/logout`
- `GET /user/check`

Problems:

- `POST /problem/create`
- `PUT /problem/update/:id`
- `DELETE /problem/delete/:id`
- `GET /problem/problemById/:id`
- `GET /problem/getAllProblem`
- `GET /problem/problemSolvedByUser`
- `GET /problem/submittedProblem/:id`

Submissions:

- `POST /submission/run/:id`
- `POST /submission/submit/:id`

Create and update problem routes require an admin cookie. Problem and submission routes require a user cookie.