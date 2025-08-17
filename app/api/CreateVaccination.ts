import axios from "axios"
import { VaccineRecord } from "../types/Types"

export const createVaccination = async (data: VaccineRecord): Promise<void> => {

  await axios.post(`${process.env.EXPO_PUBLIC_BACKEND_URL}/api/vaccinations/`, data, {
    headers: {
      "Authorization": `Bearer ${process.env.EXPO_PUBLIC_ACCESS_TOKEN}`,
    },
  })
}