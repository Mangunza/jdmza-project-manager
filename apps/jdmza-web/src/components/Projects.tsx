import { useEffect, useState } from "react";
import { projectList } from "../services/projectServices";
import ErrorToast from "./ErrorToast";

export default function Projects() {
    const [message, setMessage] = useState("");
    const [displayError, setDisplayError] = useState(false);

    useEffect(() => {
        getProjectList();
    }, []);

    function handleCloseToast() {
        setMessage("");
        setDisplayError(false);
    }

    async function getProjectList() {
        try {
            const projects = await projectList();
            console.log(projects);
        } catch (error) {
            if (error instanceof Error) {
                console.log(error.message);
                setMessage(error.message);
            } else {
                setMessage("Erro desconhecido.");
            }

            setDisplayError(true);
        }
    }

    return (
        <>
            <h1>Project List</h1>

            {displayError && (
                <ErrorToast
                    message={message}
                    onClose={handleCloseToast}
                />
            )}
        </>
    );
}