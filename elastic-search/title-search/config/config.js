import { Client } from '@elastic/elasticsearch';
import dotenv from "dotenv"
dotenv.config()

const ELASTICSEARCH_CONNECTING_STING = process.env.ELASTICSEARCH_CONNECTING_STING
const ELASTICSEARCH_USERNAME = process.env.ELASTICSEARCH_USERNAME
const ELASTICSEARCH_PASSWORD = process.env.ELASTICSEARCH_PASSWORD


export const client = new Client({
  node: ELASTICSEARCH_CONNECTING_STING,
  auth: { username: ELASTICSEARCH_USERNAME, password: ELASTICSEARCH_PASSWORD }
});