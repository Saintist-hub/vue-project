import Swal from "sweetalert2";

export function useSwal(){
    const showAlert = async(options) => {
        return await Swal.fire(options)
    };

    const showSuccess = async(message) =>{
        return await showAlert({
            title: "Success",
            text: message,
            icon: "success",
            position: "top-end",
            timer: 1500,
            showConfirmButton: false
        });
    };

    const showError = async(message) =>{
        return await showAlert({
            title: "Error Encountered",
            text: message,
            icon: "error",
            position: "top-end",
            timer: 2000,
            showConfirmButton: false
        })
    };

    const showConfirm = async(message) => {
        return await showAlert({
            title: "Are you sure?",
            text: message,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        })
    };

    return { showSuccess, showError, showConfirm };
}