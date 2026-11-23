import express from "express"
import cors from "cors"

import attendanceRouter from "./modules/attendance/presentation/attendance.routes.js"
import studentRouter from "./modules/student/presentation/student.routes.js"
import courseRouter from "./modules/course/presentation/course.route.js"
import instructorRoute from "./modules/instructor/presentation/instructor.routes.js"
import { AppError } from "./shared/errors/app-error.js"
import { errorHandler } from "./shared/middlewares/error-handler.js"


const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended : true}))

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

app.use((req, res, next) => {
  next(new AppError("Route not found", 404));
});

app.use(errorHandler);

export default app