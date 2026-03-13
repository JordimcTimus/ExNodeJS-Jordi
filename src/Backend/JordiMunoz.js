import express from 'express';
import cors from  'cors';
import admin from 'firebase-admin';
import { readFileSync } from 'fs';
import {getFirestore} from "firebase-admin/firestore";

const serviceAccount = JSON.parse(
  readFileSync("./jordimunoz-2c638-firebase-adminsdk-fbsvc-1e6406344e.json", "utf-8"));
const app = express();

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

app.use(express.json());

const port = 3000;
app.listen(port, () => {
  console.log(`Server listening on the port::${port}`);
});
app.use(cors());

app.get('/jordiMunoz/jugadors', (req, res) => {
  const jugadors = getFirestore();
  jugadors.collection('mundialMunoz').doc('finalMunoz.info.gols.jugador').get().then(jugador =>{
    res.json(jugador)
  })
});
app.post('jordiMunoz/mvp', (req, res) => {
  const MVP = getFirestore();
  MVP.collection('mundialMunoz').doc('MVP').set(req.body);
})
