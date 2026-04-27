import { toast } from "react-hot-toast";

const toastStyles = {
    style: {
        background: "#ff2056",
        color: "#fff"
    }
}

export const toastSuccess = (message: string) => {
    toast.success(message, toastStyles);
}

export const toastError = (message: string) => {
    toast.error(message, toastStyles);
}