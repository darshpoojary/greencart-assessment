const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const managerPasswordPlain = 'manager123';
const managerHash = bcrypt.hashSync(managerPasswordPlain, 10);

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (username !== 'manager') return res.status(401).json({error:'Invalid user'});
  const ok = bcrypt.compareSync(password, managerHash);
  if(!ok) return res.status(401).json({error:'Invalid credentials'});
  const token = jwt.sign({ username:'manager', role:'manager' }, process.env.JWT_SECRET, { expiresIn: '8h' });
  return res.json({ token });
});

module.exports = router;
