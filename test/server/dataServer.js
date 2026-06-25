import express from 'express';
import fs from 'fs';
import path from 'path';
import cors from 'cors';
import { fileURLToPath } from 'url';


const port = 8081;
const app = express();
app.use(cors());

const directoryPath = process.argv[2];
if (!directoryPath) {
    console.error('Please provide a directory path as a command-line argument.');
    process.exit(1);
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get('*', (req, res, next) => {
    const filePath = path.resolve(directoryPath, decodeURI(req.path).slice(1));
    if (req.path.endsWith(".gz")) {
        res.setHeader('Content-Encoding', 'gzip');
        res.sendFile(filePath);
    } else if (fs.existsSync(filePath)) {
        res.sendFile(filePath);
    } else {
        console.error(filePath);
        res.status(404).send('File not found');
    }
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
    console.log(`Serving files from directory: ${directoryPath}`);
});

