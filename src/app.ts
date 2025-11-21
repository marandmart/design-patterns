import express, {Application} from 'express';
import cors from 'cors';
import helmet from 'helmet';
import routes from './routes/index.js';

const app: Application = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use("/api/v1", routes);

export default app;