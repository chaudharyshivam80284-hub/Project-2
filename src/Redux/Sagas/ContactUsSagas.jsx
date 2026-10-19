import { put, takeEvery } from "redux-saga/effects"
import { CREATE_CONTACT_US, CREATE_CONTACT_US_RED, DELETE_CONTACT_US, DELETE_CONTACT_US_RED, GET_CONTACT_US, GET_CONTACT_US_RED, UPDATE_CONTACT_US, UPDATE_CONTACT_US_RED } from "../Constant"
import { createMultipartRecord, createRecord, deleteRecord, getRecord, updateMultipartRecord, updateRecord } from "./Services/index"

function* createSaga(action) {                                          //Worker
    let response = yield createRecord("contactus", action)
    // let response = yield createMultipartRecord("contactus", action)
    yield put({ type: CREATE_CONTACT_US_RED, payload: response })
}

function* getSaga(action) {                                             //Worker
    let response = yield getRecord("contactus")
    yield put({ type: GET_CONTACT_US_RED, payload: response })
}

function* updateSaga(action) {                                          //Worker
    yield updateRecord("contactus", action)
    yield put({ type: UPDATE_CONTACT_US_RED, payload: action.payload })
    // let response = yield updateMultipartRecord("contactus", action)
    // yield put({ type: UPDATE_CONTACT_US_RED, payload: response })
}

function* deleteSaga(action) {                                         //Worker
    yield deleteRecord("contactus", action)
    yield put({ type: DELETE_CONTACT_US_RED, payload: action.payload })
}

export default function* ContactUsSaga() {
    yield takeEvery(CREATE_CONTACT_US, createSaga)                 //Watcher
    yield takeEvery(GET_CONTACT_US, getSaga)                       //Watcher
    yield takeEvery(UPDATE_CONTACT_US, updateSaga)                 //Watcher
    yield takeEvery(DELETE_CONTACT_US, deleteSaga)                 //Watcher
}