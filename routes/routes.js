import {post } from "../controller/controller.js";
import express from 'express'

const route = express.Router();

route.post('/contactpost', post);

export default route;