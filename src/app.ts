import express from "express"
import cors from "cors"
import swaggerUi from "swagger-ui-express"
import { swaggerSpec } from "./config/swagger.js"

import attendanceRouter from "./modules/attendance/presentation/attendance.routes.js"
import studentRouter from "./modules/student/presentation/student.routes.js"
import courseRouter from "./modules/course/presentation/course.routes.js"
import instructorRoute from "./modules/instructor/presentation/instructor.routes.js"
import enrollmentRoutes from "./modules/enrollment/presentation/enrollment.routes.js";
import assignmentRoutes from "./modules/assignment/presentation/assignment.routes.js";
import submissionRoutes from "./modules/submission/presentation/submission.routes.js";
import authRoutes from "./modules/user/presentation/auth.routes.js";
import { AppError } from "./shared/errors/app-error.js"
import { errorHandler } from "./shared/middlewares/error-handler.js"


const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/api/health", (req, res)=>{
    res.status(200).json({
        success : true,
        message : "EduTrack API is running"
    })
})

app.use('/api/attendance', attendanceRouter)
app.use("/api/students", studentRouter)
app.use("/api/courses", courseRouter)
app.use("/api/instructors", instructorRoute)
app.use("/api/enrollments", enrollmentRoutes)
app.use("/api/assignments", assignmentRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/auth", authRoutes);

app.get("/api-docs.json", (req, res)=>{
    res.json(swaggerSpec)
})

app.use((req, res, next) => {
  next(new AppError("Route not found", 404));
});

app.use(errorHandler);

export default app