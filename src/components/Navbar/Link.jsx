const Link = ({ route }) => {
  return (
    <li className="hover:bg-orange-500 hover:text-white hover:duration-300 w-full p-4 rounded-2xl">
      <a className="text-lg lg:text-xl font-semibold" href={route?.path}>
        {route?.name}
      </a>
    </li>
  );
};

export default Link;
