import "./PageLoader.module.css";

const PageLoader = () => {
    return (
        <div className="page-loader">
            <div className="spinner"></div>
            <p>Carregando página...</p>
        </div>
    );
};

export default PageLoader;