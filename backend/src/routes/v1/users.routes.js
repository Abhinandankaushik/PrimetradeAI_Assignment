const router = require('express').Router();
const { body, param } = require('express-validator');
const validate = require('../../middleware/validate');
const { protect, authorize } = require('../../middleware/auth');
const c = require('../../controllers/userController');

router.use(protect, authorize('admin'));

/**
 * @openapi
 * /users:
 *   get:
 *     tags: [Users]
 *     summary: List all users
 *     description: Returns a list of all registered users. Restricted to administrators.
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items: { type: array, items: { $ref: '#/components/schemas/User' } }
 *                 total: { type: integer }
 */
router.get('/', c.list);

/**
 * @openapi
 * /users/{id}/role:
 *   put:
 *     tags: [Users]
 *     summary: Update user role
 *     description: Change a user's permission level. Restricted to administrators.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [role]
 *             properties:
 *               role: { type: string, enum: [user, admin] }
 *     responses:
 *       200:
 *         description: Role updated successfully
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/User' }
 */
router.put(
  '/:id/role',
  [param('id').isMongoId(), body('role').isIn(['user', 'admin'])],
  validate,
  c.updateRole
);

/**
 * @openapi
 * /users/{id}:
 *   delete:
 *     tags: [Users]
 *     summary: Delete user
 *     description: Permanently remove a user account. Restricted to administrators.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: User deleted successfully
 */
router.delete('/:id', [param('id').isMongoId()], validate, c.remove);

module.exports = router;
