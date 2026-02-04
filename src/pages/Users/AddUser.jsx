import React, { useState } from "react";
import Select from "react-select";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Alert,
} from "react-bootstrap";
import { Controller, useForm } from "react-hook-form";
import "./AddUser.css";

const AddUser = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    control ,
    watch,
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      role: "",
      userDetails: {
        frstName: "",
        lastName: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        contry: "",
        zip: "",
      },
    },
  });

  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState("");
  const [selectedRole, setSelectedRole] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

    const [showPwdDropdown, setShowPwdDropdown] = useState(false);

  const passwordSuggestions = ["Test@123", "Admin@123", "User@123"];

  const roleOptions = [
    { value: "ROLE_ADMIN", label: "Admin" },
    { value: "ROLE_STAFF", label: "Institute Staff" },
    { value: "ROLE_USER", label: "Student" },
  ];

  const onSubmit = (data) => {
    try{
    console.log(data);
    const formData = {
      ...data,
      role: data.role.value,
    };
    console.log("Form Data to be submitted:", formData);
     setSubmitSuccess(true);
      setError('');
      
      // Reset form
      reset();
      setSelectedRole(null);

      setTimeout(() => {
        setSubmitSuccess(false);
      }, 3000);
    } catch (err) {
      setError("Failed to add user. Please try again.");
      setSubmitSuccess(false);
    };
  };

  const handleRoleChange = (selectedOption) => {
    setSelectedRole(selectedOption);
    setValue('role', selectedOption, { shouldValidate: true });
  }

  const autoGeneratePassword = () => {
    // ✅ Example random password generator
    const randomPwd =
      "Pwd@" + Math.random().toString(36).slice(2, 8).toUpperCase();
    setValue("password", randomPwd, { shouldValidate: true });
  };

  return (
    <div className="add-user-container">
      <Container fluid>
        <Row className="add-user-header">
          <Col>
            <h2>Add New User</h2>
            <p>Create a new user account with details</p>
          </Col>
        </Row>

        <Row>
          <Col lg={8} xl={9}>
            {submitSuccess && (
              <Alert
                variant="success"
                dismissible
                onClose={() => setSubmitSuccess(false)}
              >
                <strong>Success!</strong> User added successfully!
              </Alert>
            )}

            {error && (
              <Alert variant="danger" dismissible onClose={() => setError("")}>
                <strong>Error!</strong> {error}
              </Alert>
            )}

            {/* ✅ Normal HTML form */}
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Basic Information Card */}
              <Card className="add-user-form-card p-3">
                <h5>Basic Information</h5>

                <Row className="g-3">
                  {/* Username */}
                  <Col xs={12} md={6}>
                    <div className="form-group">
                      <label className="required">Username</label>
                      <input
                        type="text"
                        placeholder="Enter username"
                        className={`form-control ${
                          errors.username ? "is-invalid" : ""
                        }`}
                        {...register("username", {
                          required: "Username is required",
                          minLength: {
                            value: 3,
                            message: "Username must be at least 3 characters",
                          },
                        })}
                      />
                      {errors.username && (
                        <div className="invalid-feedback">
                          {errors.username.message}
                        </div>
                      )}
                    </div>
                  </Col>

                  {/* Email */}
                  <Col xs={12} md={6}>
                    <div className="form-group">
                      <label className="required">Email Address</label>
                      <input
                        type="email"
                        placeholder="Enter email"
                        className={`form-control ${
                          errors.email ? "is-invalid" : ""
                        }`}
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value:
                              /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address",
                          },
                        })}
                      />
                      {errors.email && (
                        <div className="invalid-feedback">
                          {errors.email.message}
                        </div>
                      )}
                    </div>
                  </Col>

                  {/* ✅ Password with suggestion dropdown */}
                  <Col xs={12} md={6}>
                    <div className="form-group">
                      <label className="required">Password</label>

                      <div
                        style={{ position: "relative" }}
                        onMouseEnter={() => setShowPwdDropdown(true)}
                        onMouseLeave={() => setShowPwdDropdown(false)}
                      >
                        <input
                          type="text"
                          placeholder="Select password"
                          readOnly
                          value={watch("password") || ""}
                          className={`form-control ${
                            errors.password ? "is-invalid" : ""
                          }`}
                          style={{ cursor: "pointer" }}
                          {...register("password", {
                            required: "Password is required",
                            minLength: {
                              value: 6,
                              message:
                                "Password must be at least 6 characters",
                            },
                          })}
                        />

                        {/* ✅ Dropdown */}
                        {showPwdDropdown && (
                          <div
                            style={{
                              position: "absolute",
                              top: "45px",
                              left: 0,
                              width: "100%",
                              background: "#fff",
                              border: "1px solid #ddd",
                              borderRadius: "8px",
                              boxShadow: "0 6px 15px rgba(0,0,0,0.12)",
                              zIndex: 999,
                              overflow: "hidden",
                            }}
                          >
                            {passwordSuggestions.map((pwd, idx) => (
                              <div
                                key={idx}
                                onClick={() => {
                                  setValue("password", pwd, {
                                    shouldValidate: true,
                                  });
                                  // toast.success("Password selected ✅");
                                  setShowPwdDropdown(false);
                                }}
                                style={{
                                  padding: "10px 12px",
                                  cursor: "pointer",
                                  borderBottom:
                                    idx !== passwordSuggestions.length - 1
                                      ? "1px solid #f1f1f1"
                                      : "none",
                                }}
                              >
                                {pwd}
                              </div>
                            ))}

                            {/* ✅ optional generate button */}
                            <div
                              onClick={() => {
                                autoGeneratePassword();
                                // toast.info("Password generated 🔐");
                                setShowPwdDropdown(false);
                              }}
                              style={{
                                padding: "10px 12px",
                                cursor: "pointer",
                                fontWeight: "600",
                              }}
                            >
                              Generate Random Password
                            </div>
                          </div>
                        )}
                      </div>

                      {errors.password && (
                        <div className="invalid-feedback d-block">
                          {errors.password.message}
                        </div>
                      )}
                    </div>
                  </Col>

                  {/* Role */}
                  <Col xs={12} md={6}>
                    <div className="form-group">
                      <label className="required">User Role</label>

                      <Controller
                        name="role"
                        control={control}
                        rules={{ required: "Role is required" }}
                        render={({ field }) => (
                          <Select
                            options={roleOptions}
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Select user role"
                            isClearable
                          />
                        )}
                      />

                      {errors.role && (
                        <div className="text-danger small mt-1">
                          {errors.role.message}
                        </div>
                      )}
                    </div>
                  </Col>
                </Row>
              </Card>

              {/* User Details Card */}
              <Card className="add-user-form-card p-3 mt-3">
                <h5>User Details</h5>

                <div className="add-user-form-section">
                  <h6>Contact Information</h6>

                  <Row className="g-3">
                    {/* Cell Phone */}
                    <Col xs={12} md={6}>
                      <div className="form-group">
                        <label>Cell Phone Number</label>
                        <input
                          type="tel"
                          placeholder="Enter cell number"
                          className={`form-control ${
                            errors.userDetails?.user_cell_no ? "is-invalid" : ""
                          }`}
                          {...register("userDetails.user_cell_no", {
                            pattern: {
                              value: /^[0-9]{10}$/,
                              message: "Invalid phone number (10 digits)",
                            },
                          })}
                        />
                        {errors.userDetails?.user_cell_no && (
                          <div className="invalid-feedback">
                            {errors.userDetails.user_cell_no.message}
                          </div>
                        )}
                      </div>
                    </Col>

                    {/* Birth Date */}
                    <Col xs={12} md={6}>
                      <div className="form-group">
                        <label>Birth Date</label>
                        <input
                          type="date"
                          className={`form-control ${
                            errors.userDetails?.user_birthdate
                              ? "is-invalid"
                              : ""
                          }`}
                          {...register("userDetails.user_birthdate")}
                        />
                        {errors.userDetails?.user_birthdate && (
                          <div className="invalid-feedback">
                            {errors.userDetails.user_birthdate.message}
                          </div>
                        )}
                      </div>
                    </Col>
                  </Row>
                </div>

                <div className="add-user-form-section mt-3">
                  <h6>Address Information</h6>

                  <Row className="g-3">
                    {/* Address */}
                    <Col xs={12}>
                      <div className="form-group">
                        <label>Address</label>
                        <textarea
                          rows={2}
                          placeholder="Enter full address"
                          className={`form-control ${
                            errors.userDetails?.user_address ? "is-invalid" : ""
                          }`}
                          {...register("userDetails.user_address")}
                        />
                        {errors.userDetails?.user_address && (
                          <div className="invalid-feedback">
                            {errors.userDetails.user_address.message}
                          </div>
                        )}
                      </div>
                    </Col>

                    {/* City */}
                    <Col xs={12} md={4}>
                      <div className="form-group">
                        <label>City</label>
                        <input
                          type="text"
                          placeholder="Enter city"
                          className={`form-control ${
                            errors.userDetails?.user_city ? "is-invalid" : ""
                          }`}
                          {...register("userDetails.user_city")}
                        />
                        {errors.userDetails?.user_city && (
                          <div className="invalid-feedback">
                            {errors.userDetails.user_city.message}
                          </div>
                        )}
                      </div>
                    </Col>

                    {/* State */}
                    <Col xs={12} md={4}>
                      <div className="form-group">
                        <label>State</label>
                        <input
                          type="text"
                          placeholder="Enter state"
                          className={`form-control ${
                            errors.userDetails?.user_state ? "is-invalid" : ""
                          }`}
                          {...register("userDetails.user_state")}
                        />
                        {errors.userDetails?.user_state && (
                          <div className="invalid-feedback">
                            {errors.userDetails.user_state.message}
                          </div>
                        )}
                      </div>
                    </Col>

                    {/* Country */}
                    <Col xs={12} md={4}>
                      <div className="form-group">
                        <label>Country</label>
                        <input
                          type="text"
                          placeholder="Enter country"
                          className={`form-control ${
                            errors.userDetails?.user_country ? "is-invalid" : ""
                          }`}
                          {...register("userDetails.user_country")}
                        />
                        {errors.userDetails?.user_country && (
                          <div className="invalid-feedback">
                            {errors.userDetails.user_country.message}
                          </div>
                        )}
                      </div>
                    </Col>
                  </Row>
                </div>

                {/* Actions */}
                <div className="add-user-form-actions mt-4 d-flex gap-2">
                  <Button
                    variant="secondary"
                    type="button"
                    onClick={() => reset()}
                  >
                    Reset Form
                  </Button>

                  <Button variant="primary" type="submit" className="btn-gradient">
                    Add User
                  </Button>
                </div>
              </Card>
            </form>
          </Col>

          {/* Right side cards kept same */}
          <Col lg={4} xl={3}>
            <Card className="add-user-info-card p-3">
              <h5>📋 Role Information</h5>
              <ul className="add-user-info-list">
                <li>
                  <strong>Admin:</strong> Full system access
                </li>
                <li>
                  <strong>Institute Staff:</strong> Manage students
                </li>
                <li>
                  <strong>Student:</strong> View only access
                </li>
              </ul>
            </Card>

            <Card className="add-user-stats-card p-3 mt-3">
              <h5>📊 Quick Stats</h5>
              <div className="add-user-stat-row">
                <span className="add-user-stat-label">Total Users:</span>
                <strong className="add-user-stat-value">156</strong>
              </div>
              <div className="add-user-stat-row">
                <span className="add-user-stat-label">Active Users:</span>
                <strong className="add-user-stat-value text-success">142</strong>
              </div>
              <div className="add-user-stat-row">
                <span className="add-user-stat-label">Inactive:</span>
                <strong className="add-user-stat-value text-danger">14</strong>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );

};

export default AddUser;
