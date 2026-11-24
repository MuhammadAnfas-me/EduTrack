/**
 * @swagger
 * /api/submissions:
 *   post:
 *     summary: Create a new submission
 *     description: Submits assignment content for an existing student and assignment.
 *     tags: [Submissions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - assignmentId
 *               - content
 *             properties:
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               assignmentId:
 *                 type: string
 *                 example: "674123456789abcdef123456"
 *               content:
 *                 type: string
 *                 example: "My completed assignment solution."
 *               status:
 *                 type: string
 *                 enum: [SUBMITTED, REVIEWED, LATE]
 *                 example: SUBMITTED
 *     responses:
 *       201:
 *         description: Submission created successfully
 *       400:
 *         description:  Validation failed or invalid ID format
 *       404:
 *         description: Student or assignment not found
 *       409:
 *         description: Student has already submitted this assignment
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/submissions:
 *   get:
 *     summary: Get all submissions
 *     description: Retrieves all assignment submissions.
 *     tags: [Submissions]
 *     responses:
 *       200:
 *         description: Submissions retrieved successfully
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/submissions/{id}:
 *   get:
 *     summary: Get submission by ID
 *     description: Retrieves a specific submission using its MongoDB ID.
 *     tags: [Submissions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: "674123456789abcdef123456"
 *     responses:
 *       200:
 *         description: Submission retrieved successfully
 *       400:
 *         description:  Validation failed or Invalid MongoDB ID
 *       404:
 *         description: Submission not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/submissions/{id}:
 *   put:
 *     summary: Update submission
 *     description: Updates the content or status of an existing submission.
 *     tags: [Submissions]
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
 *               content:
 *                 type: string
 *                 example: "Updated assignment solution."
 *               status:
 *                 type: string
 *                 enum: [SUBMITTED, REVIEWED, LATE]
 *                 example: REVIEWED
 *     responses:
 *       200:
 *         description: Submission updated successfully
 *       400:
 *         description:  Validation failed or invalid MongoDB ID
 *       404:
 *         description: Submission not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/submissions/{id}:
 *   delete:
 *     summary: Delete submission
 *     description: Deletes an existing submission using its MongoDB ID.
 *     tags: [Submissions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: "674123456789abcdef123456"
 *     responses:
 *       200:
 *         description: Submission deleted successfully
 *       400:
 *         description: Invalid MongoDB ID
 *       404:
 *         description: Submission not found
 *       500:
 *         description: Internal server error
 */