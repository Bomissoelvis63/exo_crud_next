"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

// type PersonalInfoUserProfile 
interface PersonalInfoUserProfile {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    bio: string;
    facebook: string;
    x: string;
    linkedin: string;
    instagram: string;
    };

// type AddressUserProfile
interface AddressUserProfile {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    taxId: string;
};

interface UserContextType {
  user: {
        info: PersonalInfoUserProfile;
        address: AddressUserProfile;
        status?: string;
        type?: string;
    } | null;
  setUser: (user: { 
    info: PersonalInfoUserProfile;
    address: AddressUserProfile;
    status?: string;
    type?: string;
    } | null) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ 
    children 
}) => {
  const [user, setUser] = useState<{ 
    info: PersonalInfoUserProfile;
    address: AddressUserProfile;
    status?: string;
    type?: string;
} | null>(null);

  useEffect(() => {
    // Simulate fetching user data from an API or local storage
    const fetchUser = async () => {
      // Replace with actual fetch logic
      const fetchedUser = {
        info: {
            firstName: "Bomisso",
            lastName: "Elvis",
            email: "bomissoelvis@gmail.com",
            phone: "+225 07 99 68 67 99",
            bio: "Dévoloppeur Frontend",
            facebook: "https://www.facebook.com/PimjoHQ",
            x: "https://x.com/PimjoHQ",
            linkedin: "https://www.linkedin.com/company/pimjo",
            instagram: "https://instagram.com/PimjoHQ",
        },
        address: {
            street: "123 Main St",
            city: "Dhaka",
            state: "Dhaka",
            zip: "1212",
            country: "Bangladesh",
            taxId: "AS4568384",
        },
        status: "userSchool",
        type: "teacher",
      };
      setUser(fetchedUser);
    };

    fetchUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};