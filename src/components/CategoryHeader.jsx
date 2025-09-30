import React from "react";

function CategoryHeader({categoryName, categoryIcon}){

    const styles = {
        "display": "flex",
        "width": "90px",
        "height": "30px",
        "backgroundColor": "#FFA90073",
        "fontSize": "11px",
        "alignItems": "center",
        "border": "0.51px solid #FFA90073",
        "flex": "0 0 auto",
        "borderRadius": "8px"
    };

    return (
        <>    
            <div className="category" style={styles}>
                <img className="category-icon" src={categoryIcon} alt={categoryName} width={18}/>
                <span className="category-name">{categoryName}</span>
            </div>
        </>
    );
}

export default CategoryHeader;