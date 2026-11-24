/**
 * @swagger
 * /api/attendance:
 *   post:
 *     summary: Create attendance record
 *     description: Creates an attendance record after validating the student and course references.
 *     tags: [Attendance]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - courseId
 *               - date
 *               - status
 *             properties:
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               courseId:
 *                 type: integer
 *                 example: 1
 *               date:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-11-24T00:00:00.000Z"
 *               status:
 *                 type: string
 *                 enum: [PRESENT, ABSENT, LATE]
 *                 example: PRESENT
 *     responses:
 *       201:
 *         description: Attendance created successfully
 *       400:
 *         description:  Validation failed or invalid ID format
 *       404:
 *         description: Student or course not found
 *       409:
 *         description: Attendance record already exists for this date
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/attendance:
 *   get:
 *     summary: Get all attendance records
 *     description: Retrieves all attendance records.
 *     tags: [Attendance]
 *     responses:
 *       200:
 *         description: Attendance records retrieved successfully
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/attendance/{id}:
 *   get:
 *     summary: Get attendance by ID
 *     description: Retrieves a specific attendance record using its MongoDB ID.
 *     tags: [Attendance]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: "674123456789abcdef123456"
 *     responses:
 *       200:
 *         description: Attendance retrieved successfully
 *       400:
 *         description:  Validation failed or Invalid MongoDB ID
 *       404:
 *         description: Attendance not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/attendance/{id}:
 *   put:
 *     summary: Update attendance record
 *     description: Updates an existing attendance record.
 *     tags: [Attendance]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: "674123456789abcdef123456"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               courseId:
 *                 type: integer
 *                 example: 1
 *               date:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-11-25T00:00:00.000Z"
 *               status:
 *                 type: string
 *                 enum: [PRESENT, ABSENT, LATE]
 *                 example: ABSENT
 *     responses:
 *       200:
 *         description: Attendance updated successfully
 *       400:
 *         description:  Validation failed or invalid MongoDB ID
 *       404:
 *         description: Attendance, student, or course not found
 *       409:
 *         description: Attendance record already exists for this date
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/attendance/{id}:
 *   delete:
 *     summary: Delete attendance record
 *     description: Deletes an existing attendance record using its MongoDB ID.
 *     tags: [Attendance]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: "674123456789abcdef123456"
 *     responses:
 *       200:
 *         description: Attendance deleted successfully
 *       400:
 *         description: Invalid MongoDB ID
 *       404:
 *         description: Attendance not found
 *       500:
 *         description: Internal server error
 */