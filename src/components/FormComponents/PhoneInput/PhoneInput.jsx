import { useState } from "react";

import { FormErrorMessage } from "../../Helpers/FormErrorMessage";
import style from "../PhoneInput/phone-input-style.module.css";

const countries = [
  { name: "Ukraine", code: "+380", iso: "ua" },
  { name: "USA", code: "+1", iso: "us" },
  { name: "Poland", code: "+48", iso: "pl" },
  { name: "Germany", code: "+49", iso: "de" },
  { name: "United Kingdom", code: "+44", iso: "gb" },
];

const PhoneInput = ({ phone, setPhone, register, setValue, errors }) => {
  const [selected, setSelected] = useState(countries[0]);
  const [open, setOpen] = useState(false);

  const handleInputChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "");
    const fullPhone = `${selected.code} ${digits}`;

    setPhone((prev) => ({ ...prev, mobilePhone: fullPhone }));
    setValue("PhoneRequired", digits, { shouldValidate: true });
  };

 

  const handleCountrySelect = (c) => {
    setSelected(c);
    setOpen(false);

    const digits = phone.mobilePhone.replace(/\D/g, "");
    const fullPhone = `${c.code} ${digits}`;

    setPhone((prev) => ({ ...prev, mobilePhone: fullPhone }));
  };

  return (
    <>
      <div className={style.phone_wrapper}>
        <div className={style.phone_left} onClick={() => setOpen(!open)}>
          <img
            src={`https://flagcdn.com/24x18/${selected.iso}.png`}
            alt={selected.name}
            className={style.flag}
          />
          <span className={style.phone_code}>{selected.code}</span>
          <span className={style.arrow}>{open ? "▲" : "▼"}</span>
        </div>

        <input
          type="tel"
          placeholder="Enter phone number"
          className={style.phone_input}
          {...register("PhoneRequired", { required: true })}
          value={phone.mobilePhone} 
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, "");
            setPhone((prev) => ({ ...prev, mobilePhone: val }));
          }}
        />

        {open && (
          <div className={style.dropdown_login}>
            {countries.map((c) => (
              <div
                key={c.iso}
                className={style.dropdown_item}
                onClick={() => handleCountrySelect(c)}
              >
                <img
                  src={`https://flagcdn.com/24x18/${c.iso}.png`}
                  alt={c.name}
                  className={style.flag}
                />
                <span className={style.country_name}>{c.name}</span>
                <span className={style.country_code}>{c.code}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      {errors.PhoneRequired && (
        <FormErrorMessage text={errors.PhoneRequired.message} />
      )}
    </>
  );
};

export { PhoneInput };
