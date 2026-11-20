const User = require('../models/User');
const bcrypt = require('bcryptjs');
const auth = require("../auth");
const { errorHandler } = require('../auth');

module.exports.registerUser = (req, res) => {

    if (!req.body || !req.body.email || !req.body.email.includes("@")){
        return res.status(400).send({ message: 'Invalid email format' });
    }
    else if (!req.body.password || req.body.password.length < 8) {
        return res.status(400).send({ message: 'Password must be atleast 8 characters long' });
    } else {

        let newUser = new User({
            email : req.body.email,
            password : bcrypt.hashSync(req.body.password, 10),
            isAdmin: req.body.isAdmin !== undefined ? req.body.isAdmin : false
        })

        return newUser.save()
        .then((result) => res.status(201).send({
            message: 'Registered Successfully',
        }))
        .catch(error => errorHandler(error, req, res));
    }
};

module.exports.loginUser = (req, res) => {

    if (!req.body || !req.body.email || !req.body.email.includes("@")) {
        return res.status(400).send({ message: 'Invalid email format' });
    }

    if (!req.body.password) {
        return res.status(400).send({ message: 'Password is required' });
    }

    return User.findOne({ email : req.body.email })
    .then(result => {

        if(result == null){

            return res.status(404).send({ message: 'No email found' });

        } else {

            const isPasswordCorrect = bcrypt.compareSync(req.body.password, result.password);

            if (isPasswordCorrect) {

                return res.status(200).send({ 
                    access : auth.createAccessToken(result)
                })

            } else {

                return res.status(401).send({ message: 'Incorrect email or password' });
            }
        }
    })
    .catch(error => errorHandler(error, req, res));
}
