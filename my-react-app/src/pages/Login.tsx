import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../redux/store";
import { toggleUserType } from "../redux/slice/AuthSlice";


const Login = () => {

    const dispatch = useDispatch();
    const userType = useSelector((state: RootState) => state.role.userType);
    
    const handleChangeUserType = () => {
        dispatch(toggleUserType());
      };    

  return <>
  <h1>Bienvenido al Login</h1>
   <p>Usuario actual: {userType}</p>

      <button onClick={handleChangeUserType}>Cambiar de modo</button>
  </>;
};

export default Login;