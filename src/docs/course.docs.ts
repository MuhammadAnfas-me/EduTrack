/**
 * @swagger
 * /api/courses:
 *   post:
 *     summary: Create a new course
 *     description: Creates a course and associates it with an existing instructor.
 *     tags: [Courses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - duration
 *               - instructorId
 *             properties:
 *               title:
 *                 type: string
 *                 example: Full Stack Development
 *               description:
 *                 type: string
 *                 example: Complete full stack development course
 *               duration:
 *                 type: integer
 *                 example: 6
 *               instructorId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Course created successfully
 *       400:
 *         description:  Validation failed or invalid ID format
 *       404:
 *         description: Instructor not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/courses:
 *   get:
 *     summary: Get all courses
 *     description: Retrieves all available course records.
 *     tags: [Courses]
 *     responses:
 *       200:
 *         description: Courses retrieved successfully
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/courses/{id}:
 *   get:
 *     summary: Get course by ID
 *     description: Retrieves a specific course using its ID.
 *     tags: [Courses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Course retrieved successfully
 *       404:
 *         description: Course not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/courses/{id}:
 *   put:
 *     summary: Update course
 *     description: Updates an existing course record.
 *     tags: [Courses]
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
 *               title:
 *                 type: string
 *                 example: Advanced Full Stack Development
 *               description:
 *                 type: string
 *                 nullable: true
 *                 example: Updated course description
 *               duration:
 *                 type: integer
 *                 example: 8
 *               instructorId:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       200:
 *         description: Course updated successfully
 *       400:
 *         description:  Validation failed or invalid ID format
 *       404:
 *         description: Course or instructor not found
 *       500:
 *         description: Internal server error
 */



/**
 * @swagger
 * /api/courses/{id}:
 *   delete:
 *     summary: Delete course
 *     description: Deletes an existing course record.
 *     tags: [Courses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Course deleted successfully
 *       404:
 *         description: Course not found
 *       500:
 *         description: Internal server error
 */