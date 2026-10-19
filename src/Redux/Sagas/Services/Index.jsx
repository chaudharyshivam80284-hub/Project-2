//Create Record : used the following code when payload doesn't contain any file field
export async function createRecord(collection, action) {
    try {
         let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`, { 
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({ ...action.payload })
        })
        if(!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }
        response = await response.json()
        return response
    } catch (error) {
        console.log(error)
        return []
    }
}

//Create Record : used the following code when payload contains any file field
export async function createMultipartRecord(collection, action) {
    try {
         let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`, { 
            method: "POST",
            headers: {
            },
            body: action.payload
        })
        if(!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }
        response = await response.json()
        return response
    } catch (error) {
        console.log(error)
        return []
    }
}


//Get Record
export async function getRecord(collection, action) {
    try {
         let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`, { 
            method: "GET",
            headers: {
                "content-type": "application/json"
            }
        })
        if(!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }
        response = await response.json()
        return response
    } catch (error) {
        console.log(error)
        return []
    }
}

//update Record : used the following code when payload doesn't contain any file field
export async function updateRecord(collection, action) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${action.payload.id}`, {
            method: "PUT",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({ ...action.payload })
        })
        if(!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }
        response = await response.json()
        return response
    } catch (error) {
        console.log(error)
        return []
    }
}

//update Record : used the following code when payload contains any file field
export async function updateMultipartRecord(collection, action) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${action.payload.get("id")}`, {
            method: "PUT",
            headers: {
            },
            body: action.payload
        })
        if(!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }
        response = await response.json()
        return response
    } catch (error) {
        console.log(error)
        return []
    }
}


//Delete Record
export async function deleteRecord(collection, action) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${action.payload.id}`, {
            method: "DELETE",
            headers: {
                "content-type": "application/json"
            }
        })
        if(!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }
        response = await response.json()
        return response
    } catch (error) {
        console.log(error)
        return []
    }
}