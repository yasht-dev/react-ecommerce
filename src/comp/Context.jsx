import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [alldata, setallData] = useState([]);
  const [allCategoryData, setAllCategoryData] = useState([]);
  const [category, setcategory] = useState("");


  // api fetch

  useEffect(() => {
    const fetchData = async () => {
      try {

        const res1 = await fetch("https://fakestoreapi.com/products");
        const data1 = await res1.json();
        setAllCategoryData(data1);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {

        const res2 = await fetch(
          `https://fakestoreapi.com/products${category}`
        );
        const data2 = await res2.json();
        setallData(data2);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [category]);


  // add cart
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser"))
  );

  const [cart, setCart] = useState(() => {
    if (!currentUser) return [];
    return (
      JSON.parse(localStorage.getItem(`cart_${currentUser.email}`)) || []
    );
  });


  useEffect(() => {
    if (currentUser) {
      const userCart =
        JSON.parse(localStorage.getItem(`cart_${currentUser.email}`)) || [];

      setCart(userCart);
    } else {
      setCart([]);
    }
  }, [currentUser]);


  const [popText, setPopupText] = useState("");

  const addToCart = (product) => {

    setPopupText(`${product.title} added to cart 🛒`);

    setTimeout(() => {
      setPopupText("");
    }, 2000);

    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      cartIncrement(product.id);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const cartIncrement = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const cartDecrement = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
            ...item,
            quantity: item.quantity > 1 ? item.quantity - 1 : 1,
          }
          : item
      )
    );
  };

  const deletecart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  let totalItems = 0;
  cart.forEach((item) => (totalItems += item.quantity));

  let totalPrice = 0;
  cart.forEach((item) => {
    totalPrice += item.price * item.quantity;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(
        `cart_${currentUser.email}`,
        JSON.stringify(cart)
      );
    }
  }, [cart, currentUser]);



  // login toggel


  const [logintoggel, setLogintoggel] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });



  // SIGNUP

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();


    if (!logintoggel) {
      if (
        !formData.name ||
        !formData.email ||
        !formData.password ||
        !formData.confirmPassword
      ) {
        alert("Please fill all fields");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match");
        return;
      }


      const users = JSON.parse(localStorage.getItem("users")) || [];


      const userExists = users.find(
        (user) => user.email === formData.email
      );

      if (userExists) {
        alert("Email already registered!");
        return;
      }

      const newUser = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        password: formData.password,
      };


      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      alert("Account Created Successfully!");


      localStorage.setItem("currentUser", JSON.stringify(newUser));
      setCurrentUser(newUser);
      setCart([]);


      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      navigate("/");
      return;
    }


    // LOGIN yt@gmail.com pass 123456

    if (!formData.email || !formData.password) {
      alert("Please fill all fields");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (item) =>
        item.email === formData.email &&
        item.password === formData.password
    );

    if (!user) {
      alert("Invalid Email or Password");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    setCurrentUser(user);

    const userCart =
      JSON.parse(localStorage.getItem(`cart_${user.email}`)) || [];

    setCart(userCart);

    alert(`Welcome ${user.name}!`);


    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    navigate("/");
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    setCart([]);
    navigate("/");
  };





  const [search, setSearch] = useState("");


  return (
    <DataContext.Provider
      value={{
        popText, setPopupText,
        currentUser,
        alldata,
        allCategoryData,
        category,
        setcategory,
        cart,
        addToCart,
        cartIncrement,
        cartDecrement,
        deletecart,
        totalItems,
        totalPrice,
        formData,
        setFormData,
        handleSubmit,
        handleChange,
        logintoggel,
        setLogintoggel,
        search,
        setSearch,
        logout,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};