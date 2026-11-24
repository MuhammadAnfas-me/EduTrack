
/**
 * @swagger
 * /api/students:
 *   post:
 *     summary: Create a new student
 *     description: Creates a student record in PostgreSQL.
 *     tags: [Students]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *             properties:
 *               name:
 *                 type: string
 *                 example: Muhammad Anfas
 *               email:
 *                 type: string
 *                 format: email
 *                 example: anfas@example.com
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *     responses:
 *       201:
 *         description: Student created successfully
 *       400:
 *         description:  Validation failed or invalid ID format
 *       409:
 *         description: Student email already exists
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/students:
 *   get:
 *     summary: Get all students
 *     description: Retrieves all student records.
 *     tags: [Students]
 *     responses:
 *       200:
 *         description: Students retrieved successfully
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/students/{id}:
 *   get:
 *     summary: Get student by ID
 *     description: Retrieves a specific student using their ID.
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Student retrieved successfully
 *       404:
 *         description: Student not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/students/{id}:
 *   put:
 *     summary: Update student
 *     description: Updates an existing student record.
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Updated Student Name
 *               email:
 *                 type: string
 *                 format: email
 *                 example: updated@example.com
 *               phone:
 *                 type: string
 *                 nullable: true
 *                 example: "9876543210"
 *     responses:
 *       200:
 *         description: Student updated successfully
 *       400:
 *         description:  Validation failed or invalid ID format
 *       404:
 *         description: Student not found
 *       409:
 *         description: Email already exists
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/students/{id}:
 *   delete:
 *     summary: Delete student
 *     description: Deletes a student record.
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Student deleted successfully
 *       404:
 *         description: Student not found
 *       500:
 *         description: Internal server error
 */