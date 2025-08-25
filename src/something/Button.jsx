import PropTypes from 'prop-types';

function Button(props){
    return (
        <>
            <h1>{props.name}</h1>
            <h1>{props.age}</h1>
        </>
    );
}

Button.propTypes = {
    name: PropTypes.string.isRequired,
    age: PropTypes.string.isRequired
};

Button.defaultProps = {
    name: "Default Name",
    age: "Default Age"
};

export default Button;