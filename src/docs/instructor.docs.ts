
/**
 * @swagger
 * /api/instructors:
 *   post:
 *     summary: Create a new instructor
 *     description: Creates an instructor record in PostgreSQL.
 *     tags: [Instructors]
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
 *                 example: John Smith
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *     responses:
 *       201:
 *         description: Instructor created successfully
 *       400:
 *         description:  Validation failed or invalid ID format
 *       409:
 *         description: Instructor email already exists
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/instructors:
 *   get:
 *     summary: Get all instructors
 *     description: Retrieves all instructors records.
 *     tags: [Instructors]
 *     responses:
 *       200:
 *         description: Instructors retrieved successfully
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/instructors/{id}:
 *   get:
 *     summary: Get instructor by ID
 *     description: Retrieves a specific instructor using their ID.
 *     tags: [Instructors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Instructor retrieved successfully
 *       404:
 *         description: Instructor not found
 *       500:
 *         description: Internal server error
 */



/**
 * @swagger
 * /api/instructors/{id}:
 *   put:
 *     summary: Update instructor
 *     description: Updates an existing instructor record.
 *     tags: [Instructors]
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
 *                 example: Updated Instructor
 *               email:
 *                 type: string
 *                 format: email
 *                 example: updated@example.com
 *     responses:
 *       200:
 *         description: Instructor updated successfully
 *       400:
 *         description:  Validation failed or invalid ID format
 *       404:
 *         description: Instructor not found
 *       409:
 *         description: Instructor email already exists
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/instructors/{id}:
 *   delete:
 *     summary: Delete instructor
 *     description: Deletes an instructor record.
 *     tags: [Instructors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Instructor deleted successfully
 *       404:
 *         description: Instructor not found
 *       500:
 *         description: Internal server error
 */