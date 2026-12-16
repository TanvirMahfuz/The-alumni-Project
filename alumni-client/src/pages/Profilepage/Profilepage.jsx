import { useParams } from "react-router-dom";
import Profile from "../../components/profile-page/profile/Profile.jsx";

function Profilepage() {
  const { id } = useParams();
  return <Profile uid={id} />;
}

export default Profilepage;
