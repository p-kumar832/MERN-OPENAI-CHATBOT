import { body, validationResult } from "express-validator";
export const validate = (validations) => {
    return async (req, res, next) => {
        for (let validation of validations) {
            const result = await validation.run(req);
            if (!result.isEmpty()) {
                break;
            }
        }
        const errors = validationResult(req);
        if (errors.isEmpty()) {
            return next();
        }
        return res.status(422).json({ errors: errors.array() });
    };
};
export const loginValidator = [
    body("email").trim().isEmail().withMessage("email is reqired"),
    body("password").trim().isLength({ min: 4 }).withMessage("password should contains atleast 4 characters"),
];
export const signupValidator = [
    body("name").notEmpty().withMessage("Name is Required"),
    ...loginValidator,
];
export const chatCompletionValidator = [
    body("message").notEmpty().withMessage("Message  is required"),
];
//export const signupValidator = [
//    body("name").notEmpty().withMessage("Name is Required"),
//    body("email").trim().isEmail().withMessage("email is reqired"),
//    body("password").trim().isLength({min: 4}).withMessage("password should contains atleast 4 characters"),
//];
//# sourceMappingURL=validators.js.map