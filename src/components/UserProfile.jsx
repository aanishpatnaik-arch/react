function UserProfile({ username, age, isAdmin = false }) {
  return (
    <article className="user-profile">
      <h4>{username}</h4>
      <p>Age: {age}</p>
      <span className={isAdmin ? "badge badge-admin" : "badge badge-member"}>
        {isAdmin ? "Admin" : "Member"}
      </span>
    </article>
  );
}

export default UserProfile;
