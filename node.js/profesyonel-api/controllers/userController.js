// controllers/userController.js
const getMyProfile = (req, res) => {
  // Middleware sayesinde req.user'ın içinde artık kullanıcının bilgileri var!
  res.status(200).json({
    id: req.user.id,
    email: req.user.email
  });
};
module.exports = { getMyProfile };