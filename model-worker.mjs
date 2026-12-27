import {parentPort,workerData} from 'node:worker_threads';
import {fetchAllModel,fetchSupplement,getCalls} from './reader.mjs';
const m=workerData.supp?await fetchSupplement(workerData.supp[0],workerData.supp[1],workerData.jobs):await fetchAllModel(workerData.cfg,workerData.jobs);parentPort.postMessage({...m,calls:getCalls()});
