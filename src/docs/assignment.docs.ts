/**
 * @swagger
 * /api/assignments:
 *   post:
 *     summary: Create a new assignment
 *     description: Creates an assignment associated with an existing course.
 *     tags: [Assignments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - courseId
 *               - dueDate
 *             properties:
 *               title:
 *                 type: string
 *                 example: JavaScript Fundamentals
 *               description:
 *                 type: string
 *                 example: Complete the JavaScript exercises.
 *               courseId:
 *                 type: integer
 *                 example: 1
 *               dueDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-12-01T23:59:00.000Z"
 *     responses:
 *       201:
 *         description: Assignment created successfully
 *       400:
 *         description:  Validation failed or invalid ID format
 *       404:
 *         description: Course not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/assignments:
 *   get:
 *     summary: Get all assignments
 *     description: Retrieves all assignment records.
 *     tags: [Assignments]
 *     responses:
 *       200:
 *         description: Assignments retrieved successfully
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/assignments/{id}:
 *   get:
 *     summary: Get assignment by ID
 *     description: Retrieves a specific assignment using its MongoDB ID.
 *     tags: [Assignments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: "674123456789abcdef123456"
 *     responses:
 *       200:
 *         description: Assignment retrieved successfully
 *       400:
 *         description:  Validation failed or Invalid MongoDB ID
 *       404:
 *         description: Assignment not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/assignments/{id}:
 *   put:
 *     summary: Update assignment
 *     description: Updates an existing assignment record.
 *     tags: [Assignments]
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
 *               title:
 *                 type: string
 *                 example: Updated JavaScript Assignment
 *               description:
 *                 type: string
 *                 example: Updated assignment instructions.
 *               courseId:
 *                 type: integer
 *                 example: 2
 *               dueDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-12-05T23:59:00.000Z"
 *     responses:
 *       200:
 *         description: Assignment updated successfully
 *       400:
 *         description: IValidation failed or MongoDB ID
 *       404:
 *         description: Assignment or course not found
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/assignments/{id}:
 *   delete:
 *     summary: Delete assignment
 *     description: Deletes an existing assignment using its MongoDB ID.
 *     tags: [Assignments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: "674123456789abcdef123456"
 *     responses:
 *       200:
 *         description: Assignment deleted successfully
 *       400:
 *         description:  Validation failed or Invalid MongoDB ID
 *       404:
 *         description: Assignment not found
 *       500:
 *         description: Internal server error
 */