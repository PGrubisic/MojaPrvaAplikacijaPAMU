import LoggedInView from "../../components/auth/LoggedInView";
import LoggedOutView from "../../components/auth/LoggedOutView";
import { useAuth } from "../../hooks/useAuth"; // Uvozimo naš novi hook

export default function AuthScreen() {
  const {
    email, setEmail,
    password, setPassword,
    errorMsg,
    loggedIn,
    profile, setProfile,
    handleLogin,
    handleSaveProfile,
    handleLogout
  } = useAuth();

  if (loggedIn) {
    return (
      <LoggedInView 
        profile={profile} 
        errorMessage={errorMsg}
        onChangeName={(v) => setProfile({ ...profile, name: v })}
        onChangeAge={(v) => setProfile({ ...profile, age: v })}
        onChangeCity={(v) => setProfile({ ...profile, city: v })}
        onChangeBio={(v) => setProfile({ ...profile, bio: v })}
        onSaveProfile={handleSaveProfile} 
        onLogout={handleLogout}
      />
    );
  }

  return (
    <LoggedOutView 
      email={email} 
      password={password} 
      errorMessage={errorMsg}
      setEmail={setEmail} 
      setPassword={setPassword} 
      onLogin={handleLogin}
    />
  );
}