import axios from "axios"
const API_URL = "https://676ce7e30e299dd2ddfdcd54.mockapi.io/api/v1/pizza"

export const getPizza = async () => {
    const response = await axios.get(API_URL)
    return response.data
}