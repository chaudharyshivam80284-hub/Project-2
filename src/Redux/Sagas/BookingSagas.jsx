import { put, takeEvery } from "redux-saga/effects"
import { CREATE_BOOKING, CREATE_BOOKING_RED, DELETE_BOOKING, DELETE_BOOKING_RED, GET_BOOKING, GET_BOOKING_RED, UPDATE_BOOKING, UPDATE_BOOKING_RED } from "../Constant"
import { createMultipartRecord, createRecord, deleteRecord, getRecord, updateMultipartRecord, updateRecord } from "./Services/index"

function* createSaga(action) {                                          //Worker
    let response = yield createRecord("booking", action)
    // let response = yield createMultipartRecord("booking", action)
    yield put({ type: CREATE_BOOKING_RED, payload: response })
}

function* getSaga(action) {                                             //Worker
    let response = yield getRecord("booking")
    yield put({ type: GET_BOOKING_RED, payload: response })
}

function* updateSaga(action) {                                          //Worker
    yield updateRecord("booking", action)
    yield put({ type: UPDATE_BOOKING_RED, payload: action.payload })
    // let response = yield updateMultipartRecord("booking", action)
    // yield put({ type: UPDATE_BOOKING_RED, payload: response })
}

function* deleteSaga(action) {                                         //Worker
    yield deleteRecord("booking", action)
    yield put({ type: DELETE_BOOKING_RED, payload: action.payload })
}

export default function* BookingSaga() {
    yield takeEvery(CREATE_BOOKING, createSaga)                 //Watcher
    yield takeEvery(GET_BOOKING, getSaga)                       //Watcher
    yield takeEvery(UPDATE_BOOKING, updateSaga)                 //Watcher
    yield takeEvery(DELETE_BOOKING, deleteSaga)                 //Watcher
}