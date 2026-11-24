/**
 * @swagger
 * /api/enrollments:
 *   post:
 *     summary: Create a new enrollment
 *     description: Enrolls a student in an existing course.
 *     tags: [Enrollments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - courseId
 *             properties:
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               courseId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Enrollment created successfully
 *       400:
 *         description:  Validation failed or invalid ID format
 *       404:
 *         description: Student or course not found
 *       409:
 *         description: Student is already enrolled in this course
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/enrollments:
 *   get:
 *     summary: Get all enrollments
 *     description: Retrieves all enrollment records.
 *     tags: [Enrollments]
 *     responses:
 *       200:
 *         description: Enrollments retrieved successfully
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/enrollments/{id}:
 *   get:
 *     summary: Get enrollment by ID
 *     description: Retrieves a specific enrollment using its ID.
 *     tags: [Enrollments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Enrollment retrieved successfully
 *       404:
 *         description: Enrollment not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/enrollments/{id}:
 *   put:
 *     summary: Update enrollment status
 *     description: Updates the status of an existing enrollment.
 *     tags: [Enrollments]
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
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum:
 *                   - ACTIVE
 *                   - COMPLETED
 *                   - CANCELLED
 *                 example: COMPLETED
 *     responses:
 *       200:
 *         description: Enrollment updated successfully
 *       400:
 *         description: invalid ID format or Invalid status
 *       404:
 *         description: Enrollment not found
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/enrollments/{id}:
 *   delete:
 *     summary: Delete enrollment
 *     description: Deletes an existing enrollment record.
 *     tags: [Enrollments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Enrollment deleted successfully
 *       404:
 *         description: Enrollment not found
 *       500:
 *         description: Internal server error
 */