import {body, ValidationChain, validationResult} from "express-validator";
import { NextFunction, Request, Response } from "express";
import { error } from "console";

export const validate=(validations: ValidationChain[])=>{
    return async(req: Request, res: Response, next: NextFunction)=>{
        for(let validation of validations){
            const result=await validation.run(req);
            if(!result.isEmpty()){
                break;
            }
        }
        const errors= validationResult(req);
        if(errors.isEmpty()){
            return next();
        }
        return res.status(422).json({errors: errors.array()});
    };
};

export const loginValidator = [

    body("email").trim().isEmail().withMessage("email is reqired"),
    body("password").trim().isLength({min: 4}).withMessage("password should contains atleast 4 characters"),
];

export const signupValidator = [
    body("name").notEmpty().withMessage("Name is Required"),
    ...loginValidator,
];

export const chatCompletionValidator = [
  body("message").notEmpty().withMessage("Message  is required"),
];
