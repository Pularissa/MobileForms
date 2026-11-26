
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Switch,
  StyleSheet,
  Alert,
} from "react-native";

// ===============================
// REUSABLE FORM FIELD
// ===============================

function Field({
  label,
  value,
  onChangeText,
  error,
  placeholder,
  keyboardType = "default",
  secureTextEntry = false,
}: any) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={[styles.input, error ? styles.inputError : null]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder || label}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
      />

      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : null}
    </View>
  );
}

// ===============================
// REUSABLE OPTION BUTTONS
// ===============================

function Options({
  title,
  options,
  selected,
  onSelect,
}: any) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{title}</Text>

      <View style={styles.options}>
        {options.map((option: string) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.option,
              selected === option && styles.selectedOption,
            ]}
            onPress={() => onSelect(option)}
          >
            <Text
              style={[
                styles.optionText,
                selected === option && styles.selectedText,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// ===============================
// 1. USER REGISTRATION FORM
// ===============================

function RegistrationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const validate = () => {
    let e: any = {};

    if (name.trim().length < 3) {
      e.name = "Full name is required.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.email = "Email address is invalid.";
    }

    if (password.length < 8) {
      e.password = "Password must contain at least 8 characters.";
    }

    if (password !== confirmPassword) {
      e.confirmPassword = "Passwords do not match.";
    }

    if (!/^\+?[0-9]{9,15}$/.test(phone.trim())) {
      e.phone = "Enter a valid phone number.";
    }

    if (!terms) {
      e.terms = "You must accept the terms and conditions.";
    }

    setErrors(e);

    if (Object.keys(e).length === 0) {
      Alert.alert("Success", "Registration completed successfully!");
    }
  };

  return (
    <View>
      <Text style={styles.heading}>User Registration</Text>
      <Text style={styles.description}>
        Create your account by completing the form.
      </Text>

      <Field label="Full Name" value={name}
        onChangeText={setName} error={errors.name} />

      <Field label="Email" value={email}
        onChangeText={setEmail} error={errors.email}
        keyboardType="email-address" />

      <Field label="Password" value={password}
        onChangeText={setPassword} error={errors.password}
        secureTextEntry />

      <Field label="Confirm Password" value={confirmPassword}
        onChangeText={setConfirmPassword}
        error={errors.confirmPassword} secureTextEntry />

      <Field label="Phone Number" value={phone}
        onChangeText={setPhone} error={errors.phone}
        keyboardType="phone-pad" />

      <View style={styles.switchRow}>
        <Switch value={terms} onValueChange={setTerms} />
        <Text style={styles.switchText}>
          I accept the terms and conditions.
        </Text>
      </View>

      {errors.terms && (
        <Text style={styles.error}>{errors.terms}</Text>
      )}

      <TouchableOpacity style={styles.submit} onPress={validate}>
        <Text style={styles.submitText}>Register</Text>
      </TouchableOpacity>
    </View>
  );
}

// ===============================
// 2. STUDENT ADMISSION FORM
// ===============================

function AdmissionForm() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [nationality, setNationality] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [school, setSchool] = useState("");
  const [program, setProgram] = useState("");
  const [score, setScore] = useState("");
  const [errors, setErrors] = useState<any>({});

  const validate = () => {
    let e: any = {};
    const numericScore = Number(score);

    if (!name.trim()) e.name = "Student name is required.";
    if (!dob.trim()) e.dob = "Date of birth is required.";
    if (!gender) e.gender = "Select your gender.";
    if (!nationality.trim()) e.nationality = "Nationality is required.";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.email = "Enter a valid email address.";
    }

    if (!/^\+?[0-9]{9,15}$/.test(phone.trim())) {
      e.phone = "Enter a valid phone number.";
    }

    if (!school.trim()) e.school = "Previous school is required.";
    if (!program) e.program = "Select a program.";

    if (
      score.trim() === "" ||
      !Number.isFinite(numericScore) ||
      numericScore < 50 ||
      numericScore > 100
    ) {
      e.score = "Academic score must be between 50 and 100.";
    }

    setErrors(e);

    if (Object.keys(e).length === 0) {
      Alert.alert(
        "Application Successful",
        "Your admission application has been submitted!"
      );
    }
  };

  return (
    <View>
      <Text style={styles.heading}>Student Admission</Text>
      <Text style={styles.description}>
        Complete your school admission application.
      </Text>

      <Field label="Student Name" value={name}
        onChangeText={setName} error={errors.name} />

      <Field label="Date of Birth (DD/MM/YYYY)" value={dob}
        onChangeText={setDob} error={errors.dob} />

      <Options title="Gender"
        options={["Male", "Female"]}
        selected={gender} onSelect={setGender} />
      {errors.gender && <Text style={styles.error}>{errors.gender}</Text>}

      <Field label="Nationality" value={nationality}
        onChangeText={setNationality} error={errors.nationality} />

      <Field label="Email" value={email}
        onChangeText={setEmail} error={errors.email}
        keyboardType="email-address" />

      <Field label="Phone" value={phone}
        onChangeText={setPhone} error={errors.phone}
        keyboardType="phone-pad" />

      <Field label="Previous School" value={school}
        onChangeText={setSchool} error={errors.school} />

      <Options title="Program"
        options={["Software Development", "Networking", "Electronics"]}
        selected={program} onSelect={setProgram} />
      {errors.program && <Text style={styles.error}>{errors.program}</Text>}

      <Field label="Academic Score (50-100)" value={score}
        onChangeText={setScore} error={errors.score}
        keyboardType="numeric" />

      <TouchableOpacity style={styles.submit} onPress={validate}>
        <Text style={styles.submitText}>Submit Application</Text>
      </TouchableOpacity>
    </View>
  );
}

// ===============================
// 3. ONLINE BANKING TRANSFER FORM
// ===============================

function TransferForm() {
  const [accountName, setAccountName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("");
  const [description, setDescription] = useState("");
  const [pin, setPin] = useState("");
  const [errors, setErrors] = useState<any>({});
  const [confirmation, setConfirmation] = useState(false);

  const validate = () => {
    let e: any = {};

    if (!accountName.trim()) {
      e.accountName = "Account name is required.";
    }

    if (!/^[0-9]+$/.test(accountNumber)) {
      e.accountNumber = "Account number must contain numbers only.";
    }

    if (
      amount.trim() === "" ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      e.amount = "Amount must be greater than 0.";
    }

    if (!currency) e.currency = "Select a currency.";

    if (description.length > 100) {
      e.description = "Maximum 100 characters allowed.";
    }

    if (!/^[0-9]{4}$/.test(pin)) {
      e.pin = "PIN must contain exactly 4 digits.";
    }

    setErrors(e);

    if (Object.keys(e).length === 0) {
      setConfirmation(true);
    }
  };

  const completeTransfer = () => {
    setConfirmation(false);

    Alert.alert(
      "Confirmation",
      "Demo transfer confirmed. No real money was transferred."
    );
  };

  if (confirmation) {
    return (
      <View>
        <Text style={styles.heading}>Confirm Transfer</Text>
        <Text style={styles.summary}>Account: {accountName}</Text>
        <Text style={styles.summary}>Account Number: {accountNumber}</Text>
        <Text style={styles.summary}>Amount: {amount} {currency}</Text>

        <TouchableOpacity
          style={styles.submit}
          onPress={completeTransfer}
        >
          <Text style={styles.submitText}>Confirm Demo Transfer</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancel}
          onPress={() => setConfirmation(false)}
        >
          <Text style={styles.cancelText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View>
      <Text style={styles.heading}>Banking Transfer</Text>
      <Text style={styles.description}>
        Enter the transfer information.
      </Text>

      <Field label="Account Name" value={accountName}
        onChangeText={setAccountName} error={errors.accountName} />

      <Field label="Account Number" value={accountNumber}
        onChangeText={setAccountNumber} error={errors.accountNumber}
        keyboardType="numeric" />

      <Field label="Amount" value={amount}
        onChangeText={setAmount} error={errors.amount}
        keyboardType="decimal-pad" />

      <Options title="Currency"
        options={["RWF", "USD", "EUR"]}
        selected={currency} onSelect={setCurrency} />
      {errors.currency && <Text style={styles.error}>{errors.currency}</Text>}

      <Field label="Transfer Description (Optional)"
        value={description} onChangeText={setDescription}
        error={errors.description} />

      <Field label="4-Digit PIN" value={pin}
        onChangeText={(v: string) => setPin(v.replace(/[^0-9]/g, "").slice(0, 4))}
        error={errors.pin} secureTextEntry keyboardType="numeric" />

      <TouchableOpacity style={styles.submit} onPress={validate}>
        <Text style={styles.submitText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

// ===============================
// 4. E-COMMERCE CHECKOUT FORM
// ===============================

function CheckoutForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [quantity, setQuantity] = useState("");
  const [payment, setPayment] = useState("");
  const [delivery, setDelivery] = useState("");
  const [errors, setErrors] = useState<any>({});
  const [summary, setSummary] = useState(false);

  const validate = () => {
    let e: any = {};

    if (!name.trim()) e.name = "Customer name is required.";

    if (!/^\+?[0-9]{9,15}$/.test(phone.trim())) {
      e.phone = "Enter a valid phone number.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.email = "Enter a valid email.";
    }

    if (!address.trim()) e.address = "Delivery address is required.";
    if (!city.trim()) e.city = "City is required.";

    if (
      quantity.trim() === "" ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) <= 0
    ) {
      e.quantity = "Quantity must be greater than 0.";
    }

    if (!payment) e.payment = "Select a payment method.";
    if (!delivery) e.delivery = "Select a delivery option.";

    setErrors(e);

    if (Object.keys(e).length === 0) {
      setSummary(true);
    }
  };

  if (summary) {
    return (
      <View>
        <Text style={styles.heading}>Order Summary</Text>

        <Text style={styles.summary}>Customer: {name}</Text>
        <Text style={styles.summary}>Phone: {phone}</Text>
        <Text style={styles.summary}>Email: {email}</Text>
        <Text style={styles.summary}>Address: {address}</Text>
        <Text style={styles.summary}>City: {city}</Text>
        <Text style={styles.summary}>Quantity: {quantity}</Text>
        <Text style={styles.summary}>Payment: {payment}</Text>
        <Text style={styles.summary}>Delivery: {delivery}</Text>

        <Text style={styles.success}>
          Your order information is valid!
        </Text>

        <TouchableOpacity
          style={styles.submit}
          onPress={() => {
            Alert.alert("Order", "Demo order placed successfully!");
            setSummary(false);
          }}
        >
          <Text style={styles.submitText}>Complete Demo Order</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancel}
          onPress={() => setSummary(false)}
        >
          <Text style={styles.cancelText}>Edit Order</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View>
      <Text style={styles.heading}>E-Commerce Checkout</Text>
      <Text style={styles.description}>
        Enter your details to complete your order.
      </Text>

      <Field label="Customer Name" value={name}
        onChangeText={setName} error={errors.name} />

      <Field label="Phone Number" value={phone}
        onChangeText={setPhone} error={errors.phone}
        keyboardType="phone-pad" />

      <Field label="Email" value={email}
        onChangeText={setEmail} error={errors.email}
        keyboardType="email-address" />

      <Field label="Delivery Address" value={address}
        onChangeText={setAddress} error={errors.address} />

      <Field label="City" value={city}
        onChangeText={setCity} error={errors.city} />

      <Field label="Product Quantity" value={quantity}
        onChangeText={setQuantity} error={errors.quantity}
        keyboardType="numeric" />

      <Options title="Payment Method"
        options={["Mobile Money", "Cash", "Card"]}
        selected={payment} onSelect={setPayment} />
      {errors.payment && <Text style={styles.error}>{errors.payment}</Text>}

      <Options title="Delivery Option"
        options={["Standard", "Express", "Pickup"]}
        selected={delivery} onSelect={setDelivery} />
      {errors.delivery && <Text style={styles.error}>{errors.delivery}</Text>}

      <TouchableOpacity style={styles.submit} onPress={validate}>
        <Text style={styles.submitText}>Checkout</Text>
      </TouchableOpacity>
    </View>
  );
}

// ===============================
// 5. HOSPITAL APPOINTMENT FORM
// ===============================

function AppointmentForm() {
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState<any>({});

  const validate = () => {
    const e: any = {};

    if (!patientName.trim()) e.patientName = "Patient name is required.";
    if (!/^\+?[0-9]{9,15}$/.test(phone.trim())) {
      e.phone = "Enter a valid phone number.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.email = "Enter a valid email address.";
    }
    if (!department) e.department = "Select a department.";
    if (!doctor) e.doctor = "Select a doctor.";
    if (!date.trim()) e.date = "Appointment date is required.";
    if (!time) e.time = "Select an appointment time.";
    if (reason.trim().length < 10) {
      e.reason = "Reason for visit must contain at least 10 characters.";
    }

    const parts = date.split("/");
    if (date.trim() && parts.length === 3) {
      const [day, month, year] = parts.map(Number);
      const selectedDate = new Date(year, month - 1, day);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (
        !Number.isFinite(selectedDate.getTime()) ||
        selectedDate.getFullYear() !== year ||
        selectedDate.getMonth() !== month - 1 ||
        selectedDate.getDate() !== day ||
        selectedDate < today
      ) {
        e.date = "Appointment date cannot be in the past.";
      }
    } else if (date.trim()) {
      e.date = "Use the format DD/MM/YYYY.";
    }

    setErrors(e);
    if (Object.keys(e).length === 0) {
      Alert.alert(
        "Appointment Confirmed",
        `Your appointment with ${doctor} is scheduled for ${date} at ${time}.`
      );
    }
  };

  return (
    <View>
      <Text style={styles.heading}>Hospital Appointment</Text>
      <Text style={styles.description}>
        Request an appointment with the hospital.
      </Text>

      <Field label="Patient Name" value={patientName}
        onChangeText={setPatientName} error={errors.patientName} />
      <Field label="Phone Number" value={phone}
        onChangeText={setPhone} error={errors.phone}
        keyboardType="phone-pad" />
      <Field label="Email (Optional)" value={email}
        onChangeText={setEmail} error={errors.email}
        keyboardType="email-address" />

      <Options title="Department"
        options={["Cardiology", "General Medicine", "Pediatrics", "Orthopedics"]}
        selected={department} onSelect={(value: string) => {
          setDepartment(value);
          setDoctor("");
        }} />
      {errors.department && <Text style={styles.error}>{errors.department}</Text>}

      <Options title="Doctor"
        options={department
          ? [`Dr. ${department} Specialist`, "Dr. Smith"]
          : ["Select a department first"]}
        selected={doctor} onSelect={(value: string) => {
          if (department) setDoctor(value);
        }} />
      {errors.doctor && <Text style={styles.error}>{errors.doctor}</Text>}

      <Field label="Appointment Date (DD/MM/YYYY)" value={date}
        onChangeText={setDate} error={errors.date} />
      <Options title="Appointment Time"
        options={["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM"]}
        selected={time} onSelect={setTime} />
      {errors.time && <Text style={styles.error}>{errors.time}</Text>}

      <Field label="Reason for Visit" value={reason}
        onChangeText={setReason} error={errors.reason}
        placeholder="Minimum 10 characters" />

      <TouchableOpacity style={styles.submit} onPress={validate}>
        <Text style={styles.submitText}>Request Appointment</Text>
      </TouchableOpacity>
    </View>
  );
}

// ===============================
// 6. JOB APPLICATION FORM
// ===============================

function JobApplicationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [position, setPosition] = useState("");
  const [education, setEducation] = useState("");
  const [experience, setExperience] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [cv, setCv] = useState("");
  const [errors, setErrors] = useState<any>({});

  const validate = () => {
    const e: any = {};

    if (!name.trim()) e.name = "Full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.email = "Email address is invalid.";
    }
    if (!/^\+?[0-9]{9,15}$/.test(phone.trim())) {
      e.phone = "Enter a valid phone number.";
    }
    if (!position.trim()) e.position = "Position is required.";
    if (!education) e.education = "Select an education level.";

    if (
      experience.trim() === "" ||
      !Number.isFinite(Number(experience)) ||
      Number(experience) < 0
    ) {
      e.experience = "Years of experience must be 0 or greater.";
    }
    if (coverLetter.trim().length < 50) {
      e.coverLetter = "Cover letter must contain at least 50 characters.";
    }
    if (!cv.trim()) e.cv = "A CV or resume is required.";

    setErrors(e);
    if (Object.keys(e).length === 0) {
      Alert.alert("Application Submitted Successfully", "Your job application has been submitted.");
    }
  };

  return (
    <View>
      <Text style={styles.heading}>Job Application</Text>
      <Text style={styles.description}>
        Apply for a position with the company.
      </Text>

      <Field label="Full Name" value={name}
        onChangeText={setName} error={errors.name} />
      <Field label="Email" value={email}
        onChangeText={setEmail} error={errors.email}
        keyboardType="email-address" />
      <Field label="Phone" value={phone}
        onChangeText={setPhone} error={errors.phone}
        keyboardType="phone-pad" />
      <Field label="Position" value={position}
        onChangeText={setPosition} error={errors.position} />

      <Options title="Education Level"
        options={["Certificate", "Diploma", "Bachelor's Degree", "Master's Degree"]}
        selected={education} onSelect={setEducation} />
      {errors.education && <Text style={styles.error}>{errors.education}</Text>}

      <Field label="Years of Experience" value={experience}
        onChangeText={setExperience} error={errors.experience}
        keyboardType="numeric" />
      <Field label="Cover Letter" value={coverLetter}
        onChangeText={setCoverLetter} error={errors.coverLetter}
        placeholder="Minimum 50 characters" />
      <Field label="CV / Resume (file name or document)" value={cv}
        onChangeText={setCv} error={errors.cv}
        placeholder="e.g. John_Doe_CV.pdf" />

      <TouchableOpacity style={styles.submit} onPress={validate}>
        <Text style={styles.submitText}>Submit Application</Text>
      </TouchableOpacity>
    </View>
  );
}

// ===============================
// MAIN APPLICATION
// ===============================

export default function App() {
  const [activeForm, setActiveForm] = useState("Registration");

  const forms: any = {
    Registration: <RegistrationForm />,
    Admission: <AdmissionForm />,
    Transfer: <TransferForm />,
    Checkout: <CheckoutForm />,
    Appointment: <AppointmentForm />,
    "Job Application": <JobApplicationForm />,
  };

  return (
    <View style={styles.container}>
      <Text style={styles.appTitle}>Mobile Forms App</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.navigation}
      >
        {Object.keys(forms).map((form) => (
          <TouchableOpacity
            key={form}
            style={[
              styles.navButton,
              activeForm === form && styles.activeNav,
            ]}
            onPress={() => setActiveForm(form)}
          >
            <Text
              style={[
                styles.navText,
                activeForm === form && styles.activeNavText,
              ]}
            >
              {form}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        style={styles.formContainer}
        contentContainerStyle={{ paddingBottom: 35 }}
        keyboardShouldPersistTaps="handled"
      >
        {forms[activeForm]}
      </ScrollView>
    </View>
  );
}

// ===============================
// STYLES
// ===============================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FB",
    paddingTop: 55,
  },

  appTitle: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#123B70",
    textAlign: "center",
    marginBottom: 20,
  },

  navigation: {
    maxHeight: 55,
    paddingHorizontal: 10,
  },

  navButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#E1E8F0",
    borderRadius: 10,
    marginHorizontal: 4,
  },

  activeNav: {
    backgroundColor: "#1769AA",
  },

  navText: {
    color: "#333",
    fontWeight: "600",
  },

  activeNavText: {
    color: "#FFFFFF",
  },

  formContainer: {
    margin: 15,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
  },

  heading: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#123B70",
    marginBottom: 8,
  },

  description: {
    color: "#666",
    marginBottom: 20,
  },

  field: {
    marginBottom: 15,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 7,
    color: "#222",
  },

  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 8,
    padding: 13,
    fontSize: 15,
    backgroundColor: "#FFFFFF",
  },

  inputError: {
    borderColor: "#DC2626",
  },

  error: {
    color: "#DC2626",
    fontSize: 12,
    marginTop: 5,
  },

  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  switchText: {
    marginLeft: 10,
    color: "#333",
  },

  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  option: {
    borderWidth: 1,
    borderColor: "#1769AA",
    padding: 10,
    borderRadius: 8,
  },

  selectedOption: {
    backgroundColor: "#1769AA",
  },

  optionText: {
    color: "#1769AA",
    fontWeight: "500",
  },

  selectedText: {
    color: "#FFFFFF",
  },

  submit: {
    backgroundColor: "#1769AA",
    padding: 15,
    borderRadius: 9,
    alignItems: "center",
    marginTop: 15,
  },

  submitText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  cancel: {
    padding: 13,
    alignItems: "center",
    marginTop: 8,
  },

  cancelText: {
    color: "#1769AA",
    fontWeight: "bold",
  },

  summary: {
    fontSize: 15,
    color: "#333",
    marginVertical: 7,
  },

  success: {
    color: "#15803D",
    fontWeight: "bold",
    marginTop: 15,
  },
});
