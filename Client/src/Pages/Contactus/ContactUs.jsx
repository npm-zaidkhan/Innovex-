import React, { useState } from "react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    support: "",
    message: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
    console.log(formData);
  };

  return (
    <>
      <section
        className="elementor-section elementor-top-section elementor-element elementor-element-2ba1f73 elementor-section-boxed elementor-section-height-default elementor-section-height-default pxl-section-static-pos-no pxl-section-overflow-hidden-no pxl-container-margin-auto-no"
        data-id="2ba1f73"
        data-element_type="section"
        data-settings='{"background_background":"classic"}'
      >
        <div className="elementor-background-overlay" />
        <div className="elementor-container elementor-column-gap-default ">
          <div
            className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-cffa72b pxl-column-element-default pxl-column-overflow-hidden-no"
            data-id="cffa72b"
            data-element_type="column"
          >
            <div className="elementor-widget-wrap elementor-element-populated">
              <div
                className="elementor-element elementor-element-ce14be5 elementor-widget elementor-widget-pxl_image_group"
                data-id="ce14be5"
                data-element_type="widget"
                data-widget_type="pxl_image_group.default"
              >
                <div className="elementor-widget-container">
                  <div className="pxl-image-group d-flex-wrap layout-1">
                    <div className="pxl-img-group-wrap relative">
                      <div className="item-image relative elementor-repeater-item-b333f49  default">
                        <img
                          decoding="async"
                          src="https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/07/ev7-img.webp"
                          alt="image group"
                        />
                      </div>
                      <div className="item-image absolute elementor-repeater-item-680e4fc  default">
                        <div
                          className="item-prl-inner"
                          data-parallax='{"scale":"0.8"}'
                          style={{
                            transform:
                              "translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scaleX(NaN) scaleY(NaN) scaleZ(NaN)",
                            WebkitTransform:
                              "translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scaleX(NaN) scaleY(NaN) scaleZ(NaN)",
                          }}
                        >
                          <img
                            decoding="async"
                            src="https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/06/pt-img2.webp"
                            alt="image group"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <section
                className="elementor-section elementor-inner-section elementor-element elementor-element-48b8589 elementor-section-boxed elementor-section-height-default elementor-section-height-default pxl-section-static-pos-no pxl-section-overflow-hidden-no pxl-container-margin-auto-no"
                data-id="48b8589"
                data-element_type="section"
                data-settings='{"background_background":"classic"}'
              >
                <div className="elementor-container elementor-column-gap-no ">
                  <div
                    className="elementor-column elementor-col-100 elementor-inner-column elementor-element elementor-element-381b537 pxl-column-element-default pxl-column-overflow-hidden-no"
                    data-id="381b537"
                    data-element_type="column"
                  >
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div
                        className="elementor-element elementor-element-b32ad78 pxl-contact-info-layout-1 pxl-elementor-animate elementor-widget elementor-widget-pxl_contact_info animated fadeInUp"
                        data-id="b32ad78"
                        data-element_type="widget"
                        data-settings='{"_animation":"fadeInUp","_animation_delay":0}'
                        data-widget_type="pxl_contact_info.default"
                      >
                        <div className="elementor-widget-container">
                          <div className="pxl-ci-wrap layout-1 relative ">
                            <div className="ci-content-wrap d-flex align-items-center">
                              <div className="ci-icon col-auto">
                                <span className="pxl-icon">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 384 512"
                                  >
                                    <path d="M192 0C85.969 0 0 85.969 0 192.001C0 269.408 26.969 291.033 172.281 501.676C181.813 515.441 202.188 515.441 211.719 501.676C357.031 291.033 384 269.408 384 192.001C384 85.969 298.031 0 192 0ZM192 271.998C147.875 271.998 112 236.123 112 191.998S147.875 111.997 192 111.997S272 147.872 272 191.998S236.125 271.998 192 271.998Z"></path>
                                  </svg>
                                </span>
                              </div>
                              <div className="ci-content col">
                                <h4 className="ci-title">Farm Address</h4>
                                <div className="ci-desc">
                                  Prinsengracht 250, 2501016 PM
                                  <br />
                                  Amsterdam Netherlands
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="elementor-element elementor-element-fa9a5ae pxl-contact-info-layout-1 pxl-elementor-animate elementor-widget elementor-widget-pxl_contact_info animated fadeInUp"
                        data-id="fa9a5ae"
                        data-element_type="widget"
                        data-settings='{"_animation":"fadeInUp","_animation_delay":100}'
                        data-widget_type="pxl_contact_info.default"
                      >
                        <div className="elementor-widget-container">
                          <div className="pxl-ci-wrap layout-1 relative ">
                            <div className="ci-content-wrap d-flex align-items-center">
                              <div className="ci-icon col-auto">
                                <span className="pxl-icon">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 448 512"
                                  >
                                    <path d="M436 160c6.6 0 12-5.4 12-12v-40c0-6.6-5.4-12-12-12h-20V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h320c26.5 0 48-21.5 48-48v-48h20c6.6 0 12-5.4 12-12v-40c0-6.6-5.4-12-12-12h-20v-64h20c6.6 0 12-5.4 12-12v-40c0-6.6-5.4-12-12-12h-20v-64h20zm-228-32c35.3 0 64 28.7 64 64s-28.7 64-64 64-64-28.7-64-64 28.7-64 64-64zm112 236.8c0 10.6-10 19.2-22.4 19.2H118.4C106 384 96 375.4 96 364.8v-19.2c0-31.8 30.1-57.6 67.2-57.6h5c12.3 5.1 25.7 8 39.8 8s27.6-2.9 39.8-8h5c37.1 0 67.2 25.8 67.2 57.6v19.2z"></path>
                                  </svg>
                                </span>
                              </div>
                              <div className="ci-content col">
                                <h4 className="ci-title">Contact Us</h4>
                                <div className="ci-desc">
                                  <a href="mailto:donalfarms@gmail.com;">
                                    Donalfarms@gmail.com
                                  </a>
                                  <br />
                                  Call Us 24/7:{" "}
                                  <a href="tel:09876543210;">+1 987 654 3210</a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="elementor-element elementor-element-bd2c3de pxl-contact-info-layout-1 pxl-elementor-animate elementor-widget elementor-widget-pxl_contact_info animated fadeInUp"
                        data-id="bd2c3de"
                        data-element_type="widget"
                        data-settings='{"_animation":"fadeInUp","_animation_delay":200}'
                        data-widget_type="pxl_contact_info.default"
                      >
                        <div className="elementor-widget-container">
                          <div className="pxl-ci-wrap layout-1 relative ">
                            <div className="ci-content-wrap d-flex align-items-center">
                              <div className="ci-icon col-auto">
                                <span className="pxl-icon">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 448 512"
                                  >
                                    <path d="M224 448C347.742 448 448 347.738 448 224C448 100.258 347.742 0 224 0C100.26 0 0 100.258 0 224C0 347.738 100.26 448 224 448ZM200.014 120C200.014 106.75 210.764 96 224.014 96S248.014 106.75 248.014 120V228L302.42 268.812C313.014 276.75 315.17 291.781 307.217 302.406C302.498 308.688 295.295 312 287.998 312C282.982 312 277.936 310.438 273.607 307.188L209.607 259.188C203.576 254.656 200.014 247.562 200.014 240V120ZM224 480C127.557 480 43.648 426.617 0 347.836V464C0 490.508 21.49 512 48 512H400C426.51 512 448 490.508 448 464V347.836C404.352 426.617 320.443 480 224 480Z"></path>
                                  </svg>
                                </span>
                              </div>
                              <div className="ci-content col">
                                <h4 className="ci-title">Working Hours</h4>
                                <div className="ci-desc">
                                  Mon - Fri: 8.00am - 18.00pm
                                  <br /> Sat: 9.00am - 17.00pm Holidays: Closes
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
          <div
            className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-c58cf30 pxl-column-element-default pxl-column-overflow-hidden-no"
            data-id="c58cf30"
            data-element_type="column"
            data-settings='{"background_background":"classic"}'
          >
            <div className="elementor-widget-wrap elementor-element-populated">
              <div
                className="elementor-element elementor-element-4cf5ec6 elementor-widget__width-auto pxl-elementor-animate elementor-widget elementor-widget-pxl_image animated zoomIn"
                data-id="4cf5ec6"
                data-element_type="widget"
                data-settings='{"_animation":"zoomIn"}'
                data-widget_type="pxl_image.default"
              >
                <div className="elementor-widget-container">
                  <div
                    id="pxl_image-4cf5ec6-2658"
                    className="pxl-image-wg d-flex bob-anm"
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      width={218}
                      height={145}
                      src="https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/08/h1-img-cm-layer2.webp"
                      className="attachment-full size-full wp-image-6916"
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div
                className="elementor-element elementor-element-48ea3f8 elementor-widget elementor-widget-pxl_heading"
                data-id="48ea3f8"
                data-element_type="widget"
                data-widget_type="pxl_heading.default"
              >
                <div className="elementor-widget-container">
                  <div className="pxl-heading-wrap d-flex">
                    <div className="pxl-heading-inner  ">
                      <div className="heading-subtitle">
                        <span className="subtitle-text ">
                          Let's Cooperate Together
                        </span>
                      </div>
                      <h2
                        className="heading-title pxl-split-text split-in-right"
                        style={{ perspective: 400 }}
                      >
                        <div
                          className="split-line"
                          style={{
                            display: "block",
                            textAlign: "start",
                            position: "relative",
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              display: "inline-block",
                            }}
                          >
                            {" "}
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              C
                            </div>
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              o
                            </div>
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              n
                            </div>
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              t
                            </div>
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              a
                            </div>
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              c
                            </div>
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              t
                            </div>
                          </div>{" "}
                          <div
                            style={{
                              position: "relative",
                              display: "inline-block",
                            }}
                          >
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              U
                            </div>
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              s
                            </div>
                          </div>{" "}
                          <div
                            style={{
                              position: "relative",
                              display: "inline-block",
                            }}
                          >
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              T
                            </div>
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              o
                            </div>
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              d
                            </div>
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              a
                            </div>
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              y
                            </div>
                            <div
                              style={{
                                position: "relative",
                                display: "inline-block",
                                translate: "none",
                                rotate: "none",
                                scale: "none",
                                transform: "translate(0px, 0px)",
                                opacity: 1,
                              }}
                            >
                              !
                            </div>
                          </div>{" "}
                        </div>
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="elementor-element elementor-element-9e98513 elementor-widget elementor-widget-pxl_text_editor"
                data-id="9e98513"
                data-element_type="widget"
                data-widget_type="pxl_text_editor.default"
              >
                <div className="elementor-widget-container">
                  <div
                    id="pxl_text_editor-9e98513-8164"
                    className="pxl-text-editor-wrap d-flex "
                  >
                    <div className="pxl-text-editor elementor-clearfix">
                      <p>
                        We will reply you within 24 hours via email, thank you
                        for contacting
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="elementor-element elementor-element-4159012 elementor-widget elementor-widget-pxl_image"
                data-id={4159012}
                data-element_type="widget"
                data-widget_type="pxl_image.default"
              >
                <div className="elementor-widget-container">
                  <div
                    id="pxl_image-4159012-5488"
                    className="pxl-image-wg d-flex pxl-draw-from-left default pxl-animated"
                  >
                    <img
                      decoding="async"
                      width={81}
                      height={15}
                      src="https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/06/pxl-heading-shap.webp"
                      className="attachment-full size-full wp-image-1057"
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div
                className="elementor-element elementor-element-683ee16 elementor-widget elementor-widget-pxl_contact_form"
                data-id="683ee16"
                data-element_type="widget"
                data-widget_type="pxl_contact_form.default"
              >
                <div className="elementor-widget-container">
                  <div className="pxl-cf7-wrap relative dark">
                    <div
                      className="wpcf7 js"
                      id="wpcf7-f1076-p4812-o1"
                      lang="en-US"
                      dir="ltr"
                      data-wpcf7-id={1076}
                    >
                      <div className="screen-reader-response">
                        <p
                          role="status"
                          aria-live="polite"
                          aria-atomic="true"
                        />
                        <ul />
                      </div>
                      <form
                        action="/donalfarm/#wpcf7-f1076-p4812-o1"
                        method="post"
                        className="wpcf7-form init"
                        aria-label="Contact form"
                        noValidate="novalidate"
                        data-status="init"
                      >
                        <div style={{ display: "none" }}>
                          <input
                            type="hidden"
                            name="_wpcf7"
                            defaultValue={1076}
                          />
                          <input
                            type="hidden"
                            name="_wpcf7_version"
                            defaultValue={6.0}
                          />
                          <input
                            type="hidden"
                            name="_wpcf7_locale"
                            defaultValue="en_US"
                          />
                          <input
                            type="hidden"
                            name="_wpcf7_unit_tag"
                            defaultValue="wpcf7-f1076-p4812-o1"
                          />
                          <input
                            type="hidden"
                            name="_wpcf7_container_post"
                            defaultValue={4812}
                          />
                          <input
                            type="hidden"
                            name="_wpcf7_posted_data_hash"
                            defaultValue=""
                          />
                        </div>
                        <div className="contact-form-wrap contact-form-main">
                          <div className="row gx-15">
                            <div className="col-12 col-lg-6 control-item">
                              <p>
                                <span
                                  className="wpcf7-form-control-wrap"
                                  data-name="your-name"
                                >
                                  <input
                                    size={40}
                                    maxLength={400}
                                    className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required"
                                    aria-required="true"
                                    aria-invalid="false"
                                    placeholder="Name*"
                                    defaultValue=""
                                    type="text"
                                    name="your-name"
                                  />
                                </span>
                              </p>
                            </div>
                            <div className="col-12 col-lg-6 control-item">
                              <p>
                                <span
                                  className="wpcf7-form-control-wrap"
                                  data-name="your-email"
                                >
                                  <input
                                    size={40}
                                    maxLength={400}
                                    className="wpcf7-form-control wpcf7-email wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-email"
                                    aria-required="true"
                                    aria-invalid="false"
                                    placeholder="Email*"
                                    defaultValue=""
                                    type="email"
                                    name="your-email"
                                  />
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="row gx-15">
                            <div className="col-12 col-lg-6 control-item">
                              <p>
                                <span
                                  className="wpcf7-form-control-wrap"
                                  data-name="phone-number"
                                >
                                  <input
                                    size={40}
                                    maxLength={400}
                                    className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required"
                                    aria-required="true"
                                    aria-invalid="false"
                                    placeholder="Phone Number*"
                                    defaultValue=""
                                    type="text"
                                    name="phone-number"
                                  />
                                </span>
                              </p>
                            </div>
                            <div className="col-12 col-lg-6 control-item">
                              <p>
                                <span
                                  className="wpcf7-form-control-wrap"
                                  data-name="subject"
                                >
                                  <select
                                    className="wpcf7-form-control wpcf7-select wpcf7-validates-as-required"
                                    aria-required="true"
                                    aria-invalid="false"
                                    name="subject"
                                    style={{ display: "none" }}
                                  >
                                    <option value="">You need support?</option>
                                    <option value="join the farm">
                                      join the farm
                                    </option>
                                    <option value="farming for nature">
                                      farming for nature
                                    </option>
                                    <option value="Farm Address">
                                      Farm Address
                                    </option>
                                  </select>
                                </span>
                              </p>
                              <div
                                className="nice-select wpcf7-form-control wpcf7-select wpcf7-validates-as-required"
                                tabIndex={0}
                              >
                                <span className="current">
                                  You need support?
                                </span>
                                <ul className="list">
                                  <li data-value="" className="option selected">
                                    You need support?
                                  </li>
                                  <li
                                    data-value="join the farm"
                                    className="option"
                                  >
                                    join the farm
                                  </li>
                                  <li
                                    data-value="farming for nature"
                                    className="option"
                                  >
                                    farming for nature
                                  </li>
                                  <li
                                    data-value="Farm Address"
                                    className="option"
                                  >
                                    Farm Address
                                  </li>
                                </ul>
                              </div>
                              <p />
                            </div>
                          </div>
                          <div className="control-item message">
                            <p>
                              <span
                                className="wpcf7-form-control-wrap"
                                data-name="your-message"
                              >
                                <textarea
                                  cols={40}
                                  rows={10}
                                  maxLength={2000}
                                  className="wpcf7-form-control wpcf7-textarea wpcf7-validates-as-required"
                                  aria-required="true"
                                  aria-invalid="false"
                                  placeholder="Message..."
                                  name="your-message"
                                  defaultValue={""}
                                />
                              </span>
                            </p>
                          </div>
                          <div className="row gx-15 align-items-center">
                            <div className="col-12 col-md-6 control-item">
                              <div className="form-check form-check-inline">
                                <p>
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="inlineCheckbox1"
                                    defaultValue="option1"
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="inlineCheckbox1"
                                  >
                                    Agree to our terms and conditions
                                  </label>
                                </p>
                              </div>
                            </div>
                            <div className="col-12 col-md-6 control-item btn-form text-right">
                              <p>
                                <button className="pxl-btn" type="submit">
                                  <span className="pxl-button-text btn-text">
                                    Send Message
                                  </span>
                                  <span className="pxli-spinner" />
                                  <span className="pxl-icon pxli-angle-right2" />
                                </button>
                              </p>
                            </div>
                          </div>
                        </div>
                        <p
                          style={{ display: "none !important" }}
                          className="akismet-fields-container"
                          data-prefix="_wpcf7_ak_"
                        >
                          <label>
                            Δ
                            <textarea
                              name="_wpcf7_ak_hp_textarea"
                              cols={45}
                              rows={8}
                              maxLength={100}
                              defaultValue={""}
                            />
                          </label>
                          <input
                            type="hidden"
                            id="ak_js_1"
                            name="_wpcf7_ak_js"
                            defaultValue={1741417648700}
                          />
                        </p>
                        <div
                          className="wpcf7-response-output"
                          aria-hidden="true"
                        />
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUs;
