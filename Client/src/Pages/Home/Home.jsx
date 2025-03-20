import React, { useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const slides = [
  {
    image: "/assets/images/h1-slide1s.webp",
    heading: "Every Crop Counts, Every Farmer Matters.",
    description:
      "The paramount doctrine of the economic and technological euphoria of recent decades has been that everything depends on innovation.",
  },
  {
    image: "/assets/images/h1-slide2.webp",
    heading: "Sustainable Agriculture for a Better Future.",
    description:
      "Modern farming techniques ensure food security and economic stability for millions of farmers worldwide.",
  },
  {
    image: "/assets/images/h1-slide3.webp",
    heading: "Innovation in Agriculture Drives Progress.",
    description:
      "From smart farming to AI-driven solutions, agriculture is evolving to meet future demands.",
  },
];

const Home = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1000,
    arrows: true,
  };

  return (
    <>
      <section>
        <div className="relative w-full h-screen overflow-hidden">
          <Slider {...settings}>
            {slides.map((slide, index) => (
              <div key={index} className="relative h-screen">
                {/* Slide image */}
                <img
                  src={slide.image}
                  alt="Slide"
                  className="w-full h-full object-cover"
                />
                {/* Text content overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-start px-16 text-white z-10">
                  <h1 className="text-6xl font-bold leading-tight drop-shadow-lg shadow-black">
                    {slide.heading}
                  </h1>
                  <p className="mt-4 text-lg max-w-2xl drop-shadow-md shadow-black">
                    {slide.description}
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>
      <section
        className="elementor-section elementor-top-section elementor-element elementor-element-de49c47 elementor-section-boxed elementor-section-height-default elementor-section-height-default pxl-section-static-pos-no pxl-section-overflow-hidden-no pxl-container-margin-auto-no"
        data-id="de49c47"
        data-element_type="section"
        data-settings='{"background_background":"classic"}'
      >
        <div className="pxl-section-divider-top-img" />
        <div className="pxl-section-divider-bot-img" />
        <div className="pxl-section-shape-wrap pxl-absoluted">
          <span className="pxl-section-shape-item elementor-repeater-item-5f535f7   pxl-move-from-right ">
            <img
              decoding="async"
              src="https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/08/h1-ss-shape-1.webp"
              alt=""
            />
          </span>
        </div>
        <div className="elementor-container elementor-column-gap-default ">
          <div
            className="elementor-column elementor-col-33 elementor-top-column elementor-element elementor-element-a6e8ab6 pxl-column-element-default pxl-column-overflow-hidden-no"
            data-id="a6e8ab6"
            data-element_type="column"
          >
            <div className="elementor-widget-wrap elementor-element-populated">
              <div>
                <div>
                  <div className="pxl-fancybox-wrap d-flex text-center layout-3">
                    <div className="fancybox-inner relative scale-hover1 ">
                      <div className="fancy-img-bg" />
                      <div className="pxl-overlay" />
                      <div className="inner-wrap">
                        <div className="pxl-fancy-icon relative">
                          <span className="pxl-icon d-inline-flex">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 512 512"
                              width={512}
                              height={512}
                            />
                            {"{"}" "{"}"}
                          </span>
                        </div>
                        <div className="pxl-fancybox-content">
                          <h4 className="title pxl-heading">
                            We Use New Technology{" "}
                          </h4>
                          <span className="divider" />
                          <div className="desc">
                            Ultrices sagittis orci a scelerisque purus semper
                            eget duis at. Sollicitudin nibh sit amet commodo
                            nulla.{"{"}" "{"}"}
                          </div>
                          <a
                            className="btn d-flex align-items-center"
                            href="https://demo.7iquid.com/donalfarm/how-to-care-for-cows-to-have-the-best-quality-meat/"
                            target="_blank"
                          >
                            {"{"}" "{"}"}
                            <span className="pxl-button-text">Read More</span>
                          </a>
                          {"{"}" "{"}"}
                        </div>
                      </div>
                      <div className="title-bottom d-none">
                        <h4 className="title pxl-heading">
                          We Use New Technology{" "}
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="elementor-column elementor-col-33 elementor-top-column elementor-element elementor-element-bf98836 pxl-column-element-default pxl-column-overflow-hidden-no"
            data-id="bf98836"
            data-element_type="column"
          >
            <div className="elementor-widget-wrap elementor-element-populated">
              <div>
                <div>
                  <div className="pxl-fancybox-wrap d-flex text-center layout-3">
                    <div className="fancybox-inner relative scale-hover1 ">
                      <div className="fancy-img-bg" />
                      <div className="pxl-overlay" />
                      <div className="inner-wrap">
                        <div className="pxl-fancy-icon relative">
                          <span className="pxl-icon d-inline-flex">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 480 480"
                              width={512}
                              height={512}
                            >
                              <g id="_07-healthy" data-name="07-healthy" />
                            </svg>
                            {"{"}" "{"}"}
                          </span>
                        </div>
                        <div className="pxl-fancybox-content">
                          <h4 className="title pxl-heading">
                            Making Healthy Foods{" "}
                          </h4>
                          <span className="divider" />
                          <div className="desc">
                            Ultrices sagittis orci a scelerisque purus semper
                            eget duis at. Sollicitudin nibh sit amet commodo
                            nulla.{"{"}" "{"}"}
                          </div>
                          <a
                            className="btn d-flex align-items-center"
                            href="https://demo.7iquid.com/donalfarm/how-to-care-for-cows-to-have-the-best-quality-meat/"
                            target="_blank"
                          >
                            {"{"}" "{"}"}
                            <span className="pxl-button-text">Read More</span>
                          </a>
                          {"{"}" "{"}"}
                        </div>
                      </div>
                      <div className="title-bottom d-none">
                        <h4 className="title pxl-heading">
                          Making Healthy Foods{" "}
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="elementor-column elementor-col-33 elementor-top-column elementor-element elementor-element-166d65c pxl-column-element-default pxl-column-overflow-hidden-no"
            data-id="166d65c"
            data-element_type="column"
          >
            <div className="elementor-widget-wrap elementor-element-populated">
              <div
                className="elementor-element elementor-element-a665b82 elementor-widget elementor-widget-pxl_fancy_box"
                data-id="a665b82"
                data-element_type="widget"
                data-widget_type="pxl_fancy_box.default"
              >
                <div>
                  <div className="pxl-fancybox-wrap d-flex text-center layout-3">
                    <div className="fancybox-inner relative scale-hover1 ">
                      <div className="fancy-img-bg" />
                      <div className="pxl-overlay" />
                      <div className="inner-wrap">
                        <div className="pxl-fancy-icon relative">
                          <span className="pxl-icon d-inline-flex">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 512 512"
                              width={512}
                              height={512}
                            >
                              <g
                                id="Solar_Technology_Farming"
                                data-name="Solar Technology Farming"
                              />
                            </svg>
                            {"{"}" "{"}"}
                          </span>
                        </div>
                        <div className="pxl-fancybox-content">
                          <h4 className="title pxl-heading">
                            Reforming The Systems{" "}
                          </h4>
                          <span className="divider" />
                          <div className="desc">
                            Ultrices sagittis orci a scelerisque purus semper
                            eget duis at. Sollicitudin nibh sit amet commodo
                            nulla.{"{"}" "{"}"}
                          </div>
                          <a
                            className="btn d-flex align-items-center"
                            href="https://demo.7iquid.com/donalfarm/how-to-care-for-cows-to-have-the-best-quality-meat/"
                            target="_blank"
                          >
                            {"{"}" "{"}"}
                            <span className="pxl-button-text">Read More</span>
                          </a>
                          {"{"}" "{"}"}
                        </div>
                      </div>
                      <div className="title-bottom d-none">
                        <h4 className="title pxl-heading">
                          Reforming The Systems{" "}
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="elementor-section elementor-top-section elementor-element elementor-element-5191394 elementor-section-boxed elementor-section-height-default elementor-section-height-default pxl-section-static-pos-no pxl-section-overflow-hidden-no pxl-container-margin-auto-no"
        data-id={5191394}
        data-element_type="section"
      >
        <div className="pxl-section-divider-bot-img" />
        <div className="elementor-container elementor-column-gap-default ">
          <div
            className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-fb014e4 pxl-column-element-default pxl-column-overflow-hidden-no"
            data-id="fb014e4"
            data-element_type="column"
          >
            <div className="elementor-widget-wrap elementor-element-populated">
              <div
                className="elementor-element elementor-element-97b8aea elementor-widget elementor-widget-pxl_heading"
                data-id="97b8aea"
                data-element_type="widget"
                data-widget_type="pxl_heading.default"
              >
                <div className="elementor-widget-container">
                  <div className="pxl-heading-wrap d-flex">
                    <div className="pxl-heading-inner  ">
                      <div className="heading-subtitle">
                        <span className="subtitle-text ">
                          We have 30 years of agriculture &amp; eco farming
                          experience
                        </span>
                      </div>
                      <h2 className="heading-title pxl-split-text split-in-right">
                        Providing The Finest Products To The Best Feed
                        Suppliers.{" "}
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="elementor-element elementor-element-544adc2 elementor-widget elementor-widget-pxl_text_editor"
                data-id="544adc2"
                data-element_type="widget"
                data-widget_type="pxl_text_editor.default"
              >
                <div className="elementor-widget-container">
                  <div
                    id="pxl_text_editor-544adc2-2402"
                    className="pxl-text-editor-wrap d-flex "
                  >
                    <div className="pxl-text-editor elementor-clearfix">
                      <p>
                        Elders is headquartered in Adelaide, South Australia,
                        where our story began in 1839, but our expansive network
                        now reaches every corner of Australia.
                      </p>
                      <p>
                        At Mycorrhizal Applications (MA), we are dedicated to
                        sustainability by providing the agriculture,
                        horticulture, landscaping, and forestry industries with
                        efficient and effective microbial-based biorational
                        solutions. As the world’s leading manufacturer and
                        supplier of mycorrhizal soil inoculants, MA researches,
                        produces, and markets mycorrhizal fungi which accelerate
                        plant performance.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="elementor-element elementor-element-ed20c1a elementor-widget elementor-widget-pxl_button"
                data-id="ed20c1a"
                data-element_type="widget"
                data-widget_type="pxl_button.default"
              >
                <div className="elementor-widget-container">
                  <div
                    id="pxl_button-ed20c1a-6334"
                    className="pxl-button-wrapper d-flex align-items-center"
                  >
                    <a
                      href="https://demo.7iquid.com/donalfarm/about/"
                      className="pxl-btn default icon-ps-right has-icon pxl-split-text hover-split-text split-words-scale"
                    >
                      <span className="pxl-button-text">More About Us</span>
                      <span className="pxl-icon">
                        <span
                          aria-hidden="true"
                          className="pxl-button-icon right pxli pxli-angle-right2"
                        />
                      </span>{" "}
                    </a>
                  </div>
                </div>
              </div>
              <div
                className="elementor-element elementor-element-3f9dbad elementor-widget elementor-widget-pxl_image"
                data-id="3f9dbad"
                data-element_type="widget"
                data-widget_type="pxl_image.default"
              >
                <div className="elementor-widget-container">
                  <div
                    id="pxl_image-3f9dbad-3269"
                    className="pxl-image-wg d-flex pxl-draw-from-top default"
                  >
                    <img
                      fetchpriority="high"
                      decoding="async"
                      width={880}
                      height={403}
                      src="https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/08/h1-img1.webp"
                      className="attachment-full size-full wp-image-5871"
                      alt=""
                      srcSet="https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/08/h1-img1.webp 880w, https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/08/h1-img1-550x252.webp 550w, https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/08/h1-img1-768x352.webp 768w"
                      sizes="(max-width: 880px) 100vw, 880px"
                    />{" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-9d2db9c pxl-column-element-default pxl-column-overflow-hidden-no"
            data-id="9d2db9c"
            data-element_type="column"
          >
            <div className="elementor-widget-wrap elementor-element-populated">
              <section
                className="elementor-section elementor-inner-section elementor-element elementor-element-7f61f2a elementor-section-full_width elementor-section-height-default elementor-section-height-default pxl-section-static-pos-no pxl-section-overflow-hidden-no pxl-container-margin-auto-no"
                data-id="7f61f2a"
                data-element_type="section"
                data-settings='{"background_background":"classic"}'
              >
                <div className="elementor-container elementor-column-gap-no ">
                  <div
                    className="elementor-column elementor-col-100 elementor-inner-column elementor-element elementor-element-492a1d4 pxl-column-element-default pxl-column-overflow-hidden-no"
                    data-id="492a1d4"
                    data-element_type="column"
                  >
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div
                        className="elementor-element elementor-element-8d8ceaa elementor-widget__width-auto elementor-widget elementor-widget-pxl_icon"
                        data-id="8d8ceaa"
                        data-element_type="widget"
                        data-widget_type="pxl_icon.default"
                      >
                        <div className="elementor-widget-container">
                          <div
                            className="pxl-icon-wg pxl-animate pxl-invisible animated-normal"
                            data-settings='{"animation":"zoomIn","animation_delay":""}'
                          >
                            <div className="icon-inner relative pxl-transition">
                              <span className="pxl-icon">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  xmlnsXlink="http://www.w3.org/1999/xlink"
                                  id="Capa_1"
                                  x="0px"
                                  y="0px"
                                  width="46.607px"
                                  height="46.607px"
                                  viewBox="0 0 46.607 46.607"
                                  style={{
                                    enableBackground: "new 0 0 46.607 46.607",
                                  }}
                                  xmlSpace="preserve"
                                >
                                  <g>
                                    {" "}
                                    <g>
                                      {" "}
                                      <path d="M22.408,12.013c0.221,0.261,0.546,0.412,0.888,0.412c0.343,0,0.668-0.149,0.89-0.411c0.994-1.175,2.469-3.333,2.469-5.802   c0-2.467-1.474-4.624-2.468-5.8C23.965,0.151,23.641,0,23.298,0c-0.342,0-0.668,0.149-0.889,0.411   c-0.995,1.175-2.468,3.333-2.469,5.801C19.941,8.68,21.413,10.838,22.408,12.013z" />{" "}
                                      <path d="M23.304,20.1c0.182,0.008,4.554,0.182,7.133-2.396c1.744-1.745,2.229-4.313,2.357-5.847   c0.028-0.341-0.095-0.678-0.337-0.92c-0.242-0.242-0.579-0.365-0.921-0.336c-1.534,0.128-4.104,0.612-5.85,2.356   c-1.926,1.928-2.314,4.86-2.384,6.293c-0.069-1.433-0.458-4.365-2.385-6.293c-1.746-1.745-4.314-2.229-5.849-2.356   c-0.341-0.029-0.678,0.095-0.92,0.337c-0.242,0.243-0.364,0.579-0.336,0.92c0.128,1.534,0.612,4.102,2.356,5.846   C18.75,20.282,23.121,20.108,23.304,20.1z" />{" "}
                                      <path d="M25.688,22.209c-1.926,1.928-2.314,4.859-2.384,6.293c-0.069-1.434-0.458-4.365-2.385-6.293   c-1.746-1.745-4.314-2.229-5.849-2.356c-0.341-0.028-0.678,0.095-0.92,0.337c-0.242,0.242-0.364,0.579-0.336,0.92   c0.128,1.534,0.612,4.103,2.356,5.846c2.579,2.579,6.949,2.404,7.133,2.396c0.182,0.009,4.554,0.184,7.133-2.396   c1.745-1.745,2.229-4.313,2.357-5.848c0.028-0.341-0.095-0.678-0.337-0.919c-0.242-0.242-0.579-0.365-0.921-0.336   C30.002,19.98,27.434,20.464,25.688,22.209z" />{" "}
                                      <path d="M25.688,31.463c-1.926,1.928-2.314,4.858-2.384,6.293c-0.069-1.435-0.458-4.365-2.385-6.293   c-1.745-1.746-4.313-2.229-5.847-2.356c-0.342-0.028-0.678,0.095-0.92,0.336c-0.242,0.241-0.366,0.579-0.338,0.919   c0.128,1.533,0.611,4.104,2.356,5.847c1.764,1.765,4.368,2.24,5.895,2.362v6.668c0,0.756,0.524,1.369,1.281,1.369   c0.756,0,1.281-0.613,1.281-1.369v-6.675c1.537-0.132,4.076-0.622,5.809-2.354c1.744-1.744,2.229-4.312,2.357-5.847   c0.028-0.341-0.095-0.679-0.337-0.92c-0.242-0.242-0.579-0.365-0.921-0.336C30.002,29.233,27.434,29.717,25.688,31.463z" />{" "}
                                    </g>
                                  </g>
                                  <g />
                                  <g />
                                  <g />
                                  <g />
                                  <g />
                                  <g />
                                  <g />
                                  <g />
                                  <g />
                                  <g />
                                  <g />
                                  <g />
                                  <g />
                                  <g />
                                  <g />
                                </svg>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="elementor-element elementor-element-badc3bc pxl-counter-layout1 elementor-widget elementor-widget-pxl_counter"
                        data-id="badc3bc"
                        data-element_type="widget"
                        data-widget_type="pxl_counter.default"
                      >
                        <div className="elementor-widget-container">
                          <div className="pxl-counter d-flex-wrap layout-1">
                            <div className="counter-inner row gx-24 align-items-center relative">
                              <div className="counter-content col">
                                <h5 className="counter-title">
                                  Trust By Clients
                                </h5>
                                <span className="counter-number">
                                  <span
                                    className="pxl-counter-number-value"
                                    data-startnumber={12000}
                                    data-endnumber={12980}
                                    data-delimiter="(,ddd),dd"
                                  >
                                    12000
                                  </span>
                                  <span className="counter-number-suffix">
                                    +
                                  </span>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="elementor-element elementor-element-4c90cae elementor-widget elementor-widget-pxl_text_editor"
                        data-id="4c90cae"
                        data-element_type="widget"
                        data-widget_type="pxl_text_editor.default"
                      >
                        <div className="elementor-widget-container">
                          <div
                            id="pxl_text_editor-4c90cae-6523"
                            className="pxl-text-editor-wrap d-flex "
                          >
                            <div className="pxl-text-editor elementor-clearfix">
                              <p>
                                Lorem ipsum dolor sit amet, consectetur
                                adipiscing elit. Etiam non porttitor felis.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section
                className="elementor-section elementor-inner-section elementor-element elementor-element-76f20bf elementor-section-full_width elementor-section-height-default elementor-section-height-default pxl-section-static-pos-no pxl-section-overflow-hidden-no pxl-container-margin-auto-no"
                data-id="76f20bf"
                data-element_type="section"
                data-settings='{"background_background":"classic"}'
              >
                <div className="elementor-container elementor-column-gap-no ">
                  <div
                    className="elementor-column elementor-col-100 elementor-inner-column elementor-element elementor-element-4994e2b pxl-column-element-default pxl-column-overflow-hidden-no"
                    data-id="4994e2b"
                    data-element_type="column"
                  >
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div
                        className="elementor-element elementor-element-df12d72 elementor-widget elementor-widget-pxl_list_style"
                        data-id="df12d72"
                        data-element_type="widget"
                        data-widget_type="pxl_list_style.default"
                      >
                        <div className="elementor-widget-container">
                          <div className="pxl-list-style icon d-flex-wrap flex-column ">
                            <div className="list-item d-flex ">
                              <div className="list-icon">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 512 512"
                                >
                                  <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z" />
                                </svg>
                              </div>
                              <div className="list-content">
                                <p>Modern Agriculture Equipment</p>
                              </div>
                            </div>
                            <div className="list-item d-flex ">
                              <div className="list-icon">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 512 512"
                                >
                                  <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z" />
                                </svg>
                              </div>
                              <div className="list-content">
                                <p>Awesome Harvest of Wheat</p>
                              </div>
                            </div>
                            <div className="list-item d-flex ">
                              <div className="list-icon">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 512 512"
                                >
                                  <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z" />
                                </svg>
                              </div>
                              <div className="list-content">
                                <p>Fresh Fruits &amp; Vegetables</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="elementor-element elementor-element-d32514c elementor-widget elementor-widget-pxl_divider"
                        data-id="d32514c"
                        data-element_type="widget"
                        data-widget_type="pxl_divider.default"
                      >
                        <div className="elementor-widget-container">
                          <div className="pxl-divider horizontal animated normal">
                            <div className="pxl-divider-separator" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="elementor-element elementor-element-1b5bcaa pxl-icon-list--layout--traditional elementor-widget elementor-widget-pxl_icon_list"
                        data-id="1b5bcaa"
                        data-element_type="widget"
                        data-widget_type="pxl_icon_list.default"
                      >
                        <div className="elementor-widget-container">
                          <div className="pxl-icon-list-wg items-traditional">
                            <div
                              className="list-item relative d-flex item-traditional elementor-repeater-item-821489b pxl-hover-anm pxl-animate pxl-invisible animated-fast"
                              data-settings='{"animation":"fadeInUp","animation_delay":100}'
                            >
                              <span className="pxl-icon d-inline-flex flex-shrink-0">
                                <span className="icon-inner wobble-vertical">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    xmlnsXlink="http://www.w3.org/1999/xlink"
                                    id="Layer_1"
                                    x="0px"
                                    y="0px"
                                    viewBox="0 0 453.4 512"
                                    style={{
                                      enableBackground: "new 0 0 453.4 512",
                                    }}
                                    xmlSpace="preserve"
                                  >
                                    <style
                                      type="text/css"
                                      dangerouslySetInnerHTML={{
                                        __html:
                                          "\t.st0{fill-rule:evenodd;clip-rule:evenodd;}",
                                      }}
                                    />
                                    <path
                                      className="st0"
                                      d="M289.5,375.9c4.3,0,7.9,3.5,7.9,7.9s-3.5,7.9-7.9,7.9c-4.3,0-7.9-3.5-7.9-7.9 C281.6,379.5,285.2,375.9,289.5,375.9C289.5,375.9,289.5,375.9,289.5,375.9z M158.3,375.9c4.3,0,7.9,3.5,7.9,7.9s-3.5,7.9-7.9,7.9 c-4.3,0-7.9-3.5-7.9-7.9C150.4,379.5,153.9,375.9,158.3,375.9C158.3,375.9,158.3,375.9,158.3,375.9z M311.3,291.9 c23,7.6,44.5,19.1,63.6,34c10.4,8.1,16.5,20.4,16.8,33.6v84h-65.6l-9.2-67.1c-0.7-5.2-5.2-9.1-10.5-9h-2.9L311.3,291.9L311.3,291.9z  M223.7,275.5c21,0.1,41.8,2.9,62,8.5l-8.6,83.4H170.2l-8.6-83.3C181.9,278.7,202.7,275.8,223.7,275.5L223.7,275.5z M222.1,157.7 c28.5-0.2,56.9,1.3,85.2,4.6c0.3,2.7,0.5,5.4,0.4,8.1c0,46.4-37.6,84-84,84s-84-37.6-84-84c-0.1-2.9,0.1-5.8,0.4-8.6 C167.3,159,194.7,157.6,222.1,157.7L222.1,157.7z M184.1,34c22.3,0,26.8,5.8,40.2,5.8s17.9-5.8,40.2-5.8c21.2,0,31.2,46.1,34.4,72 c54.4,16.3,72.8,30.1,72.7,41.2c0,23.3-11.5-5.3-149.6-5.3c-140.1,0-149.6,28.5-149.6,5.3c0-11.2,18.8-25.1,73.5-41.4 C150.2,79.8,163.1,34,184.1,34L184.1,34z M136.2,291.9l7.8,75.5H141c-5.3-0.1-9.8,3.8-10.5,9l-9.2,67.1H55.8v-84 c0.3-13.2,6.4-25.5,16.8-33.6C91.7,311,113.2,299.5,136.2,291.9L136.2,291.9z"
                                    />
                                  </svg>{" "}
                                </span>
                              </span>
                              <h5 className="item-text">
                                Highly Qualified &amp; Specialized Farmers{" "}
                              </h5>
                            </div>
                            <div
                              className="list-item relative d-flex item-traditional elementor-repeater-item-8d892ba pxl-hover-anm pxl-animate pxl-invisible animated-fast"
                              data-settings='{"animation":"fadeInUp","animation_delay":200}'
                            >
                              <span className="pxl-icon d-inline-flex flex-shrink-0">
                                <span className="icon-inner wobble-vertical">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    xmlnsXlink="http://www.w3.org/1999/xlink"
                                    id="Capa_1"
                                    x="0px"
                                    y="0px"
                                    viewBox="0 0 512 512"
                                    style={{
                                      enableBackground: "new 0 0 512 512",
                                    }}
                                    xmlSpace="preserve"
                                  >
                                    <g>
                                      {" "}
                                      <g>
                                        {" "}
                                        <path d="M479.478,90h-24.3l22.8,61.5c10.499-12.9,16.5-29.099,16.5-46.5C494.478,96.599,487.879,90,479.478,90z" />{" "}
                                      </g>
                                    </g>
                                    <g>
                                      {" "}
                                      <g>
                                        {" "}
                                        <path d="M344.478,0c-21.899,0-41.7,12.001-52.2,30.601c-34.091-4.972-67.8,22.282-67.8,59.399c0,22.2,12,41.4,30,51.899   c0-87.503,80.063-131.316,145.8-103.799C391.578,15.901,369.679,0,344.478,0z" />{" "}
                                      </g>
                                    </g>
                                    <g>
                                      {" "}
                                      <g>
                                        {" "}
                                        <path d="M481.278,248.899l-56.4-152.3c-9.143-10.585-10.704-14.836-22.2-22.5v-0.298c-17.435-12.594-41.305-17.653-64.799-10.501   c-27.111,6.782-52.046,35.14-53.401,69V227c0,8.401-6.599,15-15,15h-131.4l-0.899,0.3c-1.8,4.499-2.701,9.6-2.701,14.7   c0,24.901,20.099,45,45,45h60c19.872,0,19.872,30,0,30h-60c-19.872,0-19.872,30,0,30h60c19.872,0,19.872,30,0,30h-30   c-19.872,0-19.872,30,0,30h30c57.9,0,105-47.1,105-105c0-19.872,30-19.872,30,0c0,74.399-60.601,135-135,135h-30   c-32.289,0-53.635-32.82-41.7-61.8c-29.445-7.82-43.063-42.054-25.499-68.401c-22.5-12.9-37.8-36.899-37.8-64.799   c0-14.7,4.2-28.801,11.7-40.201C105.591,195.638,90.752,182,66.677,182c-28.799,0-52.2,23.401-52.2,52.2V257   c0,123.6,68.401,255,195,255h89.099c74.101,0,133.801-27.599,168.602-77.701C501.978,384.2,507.077,318.199,481.278,248.899z    M359.478,150c-8.401,0-15-6.599-15-15s6.599-15,15-15s15,6.599,15,15S367.879,150,359.478,150z" />{" "}
                                      </g>
                                    </g>
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                  </svg>{" "}
                                </span>
                              </span>
                              <h5 className="item-text">
                                fruit, vegetables and livestock
                              </h5>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="elementor-element elementor-element-de9969f elementor-invisible pxl-elementor-animate elementor-widget elementor-widget-pxl_button"
                        data-id="de9969f"
                        data-element_type="widget"
                        data-settings='{"_animation":"fadeInUp"}'
                        data-widget_type="pxl_button.default"
                      >
                        <div className="elementor-widget-container">
                          <div
                            id="pxl_button-de9969f-2719"
                            className="pxl-button-wrapper d-flex align-items-center"
                          >
                            <a
                              href="https://demo.7iquid.com/donalfarm/about/"
                              className="link-more link icon-ps-right underline-true underline_"
                            >
                              <span className="pxl-button-text">Read More</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
      <section
        className="elementor-section elementor-top-section elementor-element elementor-element-2d50bb4 elementor-section-boxed elementor-section-height-default elementor-section-height-default pxl-section-static-pos-no pxl-section-overflow-hidden-no pxl-container-margin-auto-no"
        data-id="2d50bb4"
        data-element_type="section"
        data-settings='{"background_background":"classic"}'
      >
        <div className="pxl-section-bg-parallax-outer">
          <div className="pxl-section-bg-parallax" data-parallax='{"y":-80}' />
        </div>
        <div className="pxl-section-divider-bot-img" />
        <div className="elementor-container elementor-column-gap-default ">
          <div
            className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-8670540 pxl-column-element-default pxl-column-overflow-hidden-no"
            data-id={8670540}
            data-element_type="column"
          >
            <div className="elementor-widget-wrap elementor-element-populated">
              <div
                className="elementor-element elementor-element-acb979b elementor-widget elementor-widget-pxl_heading"
                data-id="acb979b"
                data-element_type="widget"
                data-widget_type="pxl_heading.default"
              >
                <div className="elementor-widget-container">
                  <div className="pxl-heading-wrap d-flex">
                    <div className="pxl-heading-inner center ">
                      <div className="heading-subtitle">
                        <span className="subtitle-text ">
                          What Is Our Expertise?
                        </span>
                      </div>
                      <h2 className="heading-title">
                        We Providing The <br /> Best Agricultural Services{" "}
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="elementor-element elementor-element-247c965 elementor-widget elementor-widget-pxl_text_editor"
                data-id="247c965"
                data-element_type="widget"
                data-widget_type="pxl_text_editor.default"
              >
                <div className="elementor-widget-container">
                  <div
                    id="pxl_text_editor-247c965-9712"
                    className="pxl-text-editor-wrap d-flex "
                  >
                    <div className="pxl-text-editor elementor-clearfix">
                      <p>
                        Duis eleifend euismod arcu, nec faucibus mauris finibus
                        id. Integer mattis, tellus non finibus rutrum.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="elementor-element elementor-element-2a684c3 elementor-widget elementor-widget-pxl_image"
                data-id="2a684c3"
                data-element_type="widget"
                data-widget_type="pxl_image.default"
              >
                <div className="elementor-widget-container">
                  <div
                    id="pxl_image-2a684c3-3874"
                    className="pxl-image-wg d-flex pxl-draw-from-left default"
                  >
                    <img
                      decoding="async"
                      width={81}
                      height={15}
                      src="https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/06/pxl-heading-shap.webp"
                      className="attachment-full size-full wp-image-1057"
                      alt=""
                    />{" "}
                  </div>
                </div>
              </div>
              <section
                className="elementor-section elementor-inner-section elementor-element elementor-element-4f24e2f elementor-section-full_width elementor-section-height-default elementor-section-height-default pxl-section-static-pos-no pxl-section-overflow-hidden-no pxl-container-margin-auto-no"
                data-id="4f24e2f"
                data-element_type="section"
              >
                <div className="elementor-container elementor-column-gap-default ">
                  <div
                    className="elementor-column elementor-col-25 elementor-inner-column elementor-element elementor-element-a628b8e pxl-column-element-default pxl-column-overflow-hidden-no"
                    data-id="a628b8e"
                    data-element_type="column"
                  >
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div
                        className="elementor-element elementor-element-b6af500 elementor-invisible pxl-elementor-animate elementor-widget elementor-widget-pxl_fancy_box"
                        data-id="b6af500"
                        data-element_type="widget"
                        data-settings='{"_animation":"fadeInUp","_animation_delay":0}'
                        data-widget_type="pxl_fancy_box.default"
                      >
                        <div className="elementor-widget-container">
                          <div className="pxl-fancybox-wrap d-flex text-center layout-4">
                            <div className="fancybox-inner relative">
                              <div className="pxl-fancy-icon relative">
                                <span className="pxl-icon">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    xmlnsXlink="http://www.w3.org/1999/xlink"
                                    id="Capa_1"
                                    x="0px"
                                    y="0px"
                                    viewBox="0 0 57.569 57.569"
                                    style={{
                                      enableBackground: "new 0 0 57.569 57.569",
                                    }}
                                    xmlSpace="preserve"
                                  >
                                    <g>
                                      {" "}
                                      <path d="M10.553,27.865c0-1.647,0.488-3.231,1.395-4.572c-0.298-0.962-0.452-1.97-0.452-2.969c0-4.308,2.715-8.061,6.651-9.47  c0.351-3.212,2.411-5.976,5.314-7.299c-1.492-2.415-3.847-3.831-6.018-3.479c-1.569,0.255-2.869,1.321-3.633,2.93  c-1.375-0.632-2.805-0.737-4.059-0.296C8.394,3.188,7.34,4.21,6.703,5.665c-0.845,1.927-0.846,4.407-0.029,6.765  c-1.101,0.756-1.924,1.867-2.405,3.26c-0.809,2.339-0.539,5.161,0.74,7.746c0.14,0.282,0.293,0.562,0.46,0.837  c-1.201,0.781-2.1,1.939-2.582,3.352c-0.766,2.242-0.427,4.884,0.93,7.246c0.623,1.085,1.448,2.068,2.409,2.876  c-0.321,1.344-0.078,2.821,0.704,4.158c1.093,1.865,3.062,3.13,5.166,3.343c2.818,5.296,6.224,7.998,11.095,10.339  c-5.787-6.841-9.005-12.507-9.186-21.051C11.875,33.015,10.553,30.516,10.553,27.865z" />{" "}
                                      <path d="M55.083,20.053c0.08-3.894-2.207-7.397-5.751-8.911c-0.517-3.323-3.195-5.92-6.523-6.36  c-0.03-0.331-0.093-0.661-0.188-0.987c-0.587-2.004-2.354-3.513-4.395-3.755c-1.335-0.159-2.597,0.176-3.64,0.909  c-0.93-0.615-2.013-0.947-3.123-0.947c-2.859,0-5.235,2.112-5.649,4.858c-3.269,0.66-5.72,3.573-5.72,6.981  c0,0.183,0.008,0.366,0.022,0.552c-3.79,0.682-6.62,3.975-6.62,7.932c0,1.144,0.247,2.278,0.721,3.321  c-1.065,1.139-1.663,2.638-1.663,4.22c0,2.364,1.358,4.508,3.445,5.54c-0.092,9.063,3.209,14.565,9.649,21.979l0.363,0.413  l0.066,0.075c0.976,1.095,2.381,1.697,3.958,1.697c0.273,0,0.542-0.023,0.807-0.057L30.5,56.849  c-2.149-5.111-3.468-9.649-4.204-13.683c-2.773-0.854-3.972-3.07-4.025-3.172c-0.258-0.488-0.069-1.094,0.419-1.351  c0.485-0.257,1.088-0.071,1.349,0.414c0.037,0.069,0.619,1.093,1.892,1.791c-0.348-2.617-0.449-5.007-0.348-7.161  c-0.012-0.109-0.007-0.216,0.018-0.326c0.174-3.079,0.736-5.685,1.478-7.869c-3.369-2.009-3.785-5.749-3.495-7.564  c0.087-0.545,0.601-0.922,1.145-0.83c0.545,0.087,0.916,0.598,0.831,1.142c-0.025,0.161-0.474,3.478,2.254,5.344  c0.136-0.315,0.273-0.628,0.415-0.921c2.63-5.428,6.389-8.129,7.844-9.02c-0.003-2.003,1.31-3.743,1.372-3.824  c0.335-0.439,0.965-0.521,1.401-0.187c0.438,0.335,0.522,0.962,0.188,1.4c-0.223,0.296-0.661,1.033-0.857,1.844  c2.303-0.261,4.551,1.039,4.665,1.107c0.477,0.281,0.634,0.894,0.354,1.369c-0.187,0.316-0.521,0.492-0.862,0.492  c-0.173,0-0.347-0.044-0.506-0.138c-0.697-0.407-2.819-1.306-4.273-0.61c-0.253,0.129-1.955,1.045-3.892,3.066  c3.967-0.289,6.726,0.889,6.865,0.949c0.505,0.223,0.735,0.813,0.514,1.318c-0.165,0.374-0.532,0.598-0.917,0.598  c-0.133,0-0.269-0.026-0.399-0.084c-0.075-0.032-3.458-1.434-7.942-0.501c-0.898,1.263-1.762,2.777-2.478,4.581  c-0.002,0.132-0.029,0.266-0.087,0.394c-0.038,0.085-0.089,0.159-0.145,0.227c-0.569,1.559-1.028,3.312-1.304,5.292  c2.261-1.418,5.113-1.48,5.276-1.482c0.004,0,0.008,0,0.012,0c0.546,0,0.991,0.438,0.999,0.986  c0.008,0.552-0.434,1.005-0.985,1.014c-0.042,0.001-4.157,0.097-5.557,2.484c-0.098,2.439,0.071,5.162,0.591,8.192  c0.005,0.023,0.008,0.046,0.011,0.07c0.7,4.039,2.016,8.61,4.197,13.799l0.476,0.918c0.734-0.37,1.366-0.882,1.817-1.512  c0.753-1.052,0.931-2.328,0.499-3.593c-1.808-5.305-1.752-9.353,0.166-12.033c2.486-3.475,7.664-3.994,10.528-3.994  c1.475,0,2.488,0.136,2.498,0.138l1.028,0.14l0.103-1.032c0.014-0.136,0.309-3.358-1.571-5.547  c-0.109-0.127-0.224-0.247-0.342-0.362c0.531-0.119,1.056-0.288,1.572-0.506C52.652,27.113,55.006,23.751,55.083,20.053z" />
                                    </g>
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                    <g />
                                  </svg>{" "}
                                </span>
                              </div>
                              <div className="pxl-fancybox-content relative">
                                <h4 className="title pxl-heading">
                                  Clean Vegetables{" "}
                                </h4>
                                <div className="divider" />
                                <div className="desc">
                                  Ultrices sagittis orci a scelerisque purus
                                  semper eget duis at. Sollicitudin nibh sit
                                  amet commodo nulla.{" "}
                                </div>
                                <a
                                  className="link-readmore d-inline-flex"
                                  href="https://demo.7iquid.com/donalfarm/services/clean-vegetables/"
                                  target="_blank"
                                >
                                  {" "}
                                  <span className="icon-readmore d-inline-flex">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      id="Layer_1"
                                      data-name="Layer 1"
                                      viewBox="0 0 986.06 250.15"
                                    >
                                      <defs>
                                        <style
                                          dangerouslySetInnerHTML={{
                                            __html:
                                              ".cls-1{stroke:#000;stroke-linecap:round;stroke-miterlimit:10;stroke-width:10px;}",
                                          }}
                                        />
                                      </defs>
                                      <path
                                        className="cls-1"
                                        d="M1104,159.89c-310.41-20.26-620.86-24.67-931.39.75-.2-1.38-.39-2.75-.59-4.13,2.07-.81,4.1-2.12,6.22-2.37,36.74-4.41,73.47-8.92,110.24-13,171.87-18.92,344.23-20,516.61-16.56,93.56,1.88,187.07,7.21,280.6,11,3.34.14,6.67,0,11.64,0-40.79-36.36-82.36-69-120.66-106.37l1.63-3.08c2.45,1.15,5.09,1.95,7.32,3.51q54.2,37.7,108.3,75.54c14.1,9.84,28.16,19.77,42.44,29.26,14,9.32,15.06,19.3,2.16,30.78A117.32,117.32,0,0,1,1117,180.76q-73.41,39.88-147.17,78.9a50.76,50.76,0,0,1-18.18,5.06c-2.55.27-6.9-2.78-7.73-5.43s.81-8,2.91-9.86c4.29-3.9,9.51-6.58,14.54-9.27q71.56-38.37,143.2-76.55C1104.34,162.37,1104.16,161.13,1104,159.89Z"
                                        transform="translate(-166.49 -19.59)"
                                      />
                                    </svg>{" "}
                                  </span>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="elementor-column elementor-col-25 elementor-inner-column elementor-element elementor-element-540855f pxl-column-element-default pxl-column-overflow-hidden-no"
                    data-id="540855f"
                    data-element_type="column"
                  >
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div
                        className="elementor-element elementor-element-3802672 elementor-invisible pxl-elementor-animate elementor-widget elementor-widget-pxl_fancy_box"
                        data-id={3802672}
                        data-element_type="widget"
                        data-settings='{"_animation":"fadeInUp","_animation_delay":100}'
                        data-widget_type="pxl_fancy_box.default"
                      >
                        <div className="elementor-widget-container">
                          <div className="pxl-fancybox-wrap d-flex text-center layout-4">
                            <div className="fancybox-inner relative">
                              <div className="pxl-fancy-icon relative">
                                <span className="pxl-icon">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    id="Solid"
                                    viewBox="0 0 64 64"
                                  >
                                    <path d="m34.75 26.929a11.245 11.245 0 0 0 14.987 10.609 46.747 46.747 0 0 0 2.013-12.609 22.862 22.862 0 0 0 -1.41-8.378 11.248 11.248 0 0 0 -15.59 10.378zm6.25-.25a1.75 1.75 0 1 1 1.75-1.75 1.751 1.751 0 0 1 -1.75 1.75z" />
                                    <path d="m46 41.679a14.75 14.75 0 1 1 1.855-29.379c-4.255-5.1-11.095-6.121-15.855-6.121-7.376 0-19.75 2.435-19.75 18.75 0 7.044 2.5 15.908 6.113 23.167 2.188-2.809 6.462-4.918 13.637-4.918s11.449 2.109 13.637 4.922a62.641 62.641 0 0 0 2.822-6.626 14.764 14.764 0 0 1 -2.459.205zm-23-15a1.75 1.75 0 1 1 1.75-1.75 1.751 1.751 0 0 1 -1.75 1.75z" />
                                    <path d="m60.75 2a1.75 1.75 0 0 0 -3.067-1.152 21.661 21.661 0 0 1 -10.064 6.474 18.724 18.724 0 0 1 6.212 8.726 17.727 17.727 0 0 0 6.919-14.048z" />
                                    <path d="m16.381 7.322a21.67 21.67 0 0 1 -10.064-6.475 1.75 1.75 0 0 0 -3.067 1.153 17.727 17.727 0 0 0 6.919 14.048 18.724 18.724 0 0 1 6.212-8.726z" />
                                    <path d="m59.191 26.413a11.677 11.677 0 0 0 -3.954-2.127c0 .214.013.426.013.643a47.964 47.964 0 0 1 -1.45 10.971 15.971 15.971 0 0 0 8.361 1.741 1.751 1.751 0 0 0 1.587-1.891c-.025-.24-.555-5.979-4.557-9.337z" />
                                    <path d="m8.763 24.286a11.677 11.677 0 0 0 -3.954 2.127c-4 3.358-4.532 9.1-4.553 9.34a1.751 1.751 0 0 0 1.587 1.891 15.971 15.971 0 0 0 8.357-1.744 47.964 47.964 0 0 1 -1.45-10.971c0-.217.008-.429.013-.643z" />
                                    <path d="m32 46.678c-6.627 0-12 2.123-12 6.857s5.373 10.286 12 10.286 12-5.552 12-10.286-5.373-6.857-12-6.857zm-4 9.75a1.75 1.75 0 1 1 1.75-1.75 1.75 1.75 0 0 1 -1.75 1.75zm8 0a1.75 1.75 0 1 1 1.75-1.75 1.75 1.75 0 0 1 -1.75 1.75z" />
                                  </svg>{" "}
                                </span>
                              </div>
                              <div className="pxl-fancybox-content relative">
                                <h4 className="title pxl-heading">
                                  Pure Cow's Milk{" "}
                                </h4>
                                <div className="divider" />
                                <div className="desc">
                                  Ultrices sagittis orci a scelerisque purus
                                  semper eget duis at. Sollicitudin nibh sit
                                  amet commodo nulla.{" "}
                                </div>
                                <a
                                  className="link-readmore d-inline-flex"
                                  href="https://demo.7iquid.com/donalfarm/services/pure-cows-milk/"
                                  target="_blank"
                                >
                                  {" "}
                                  <span className="icon-readmore d-inline-flex">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      id="Layer_1"
                                      data-name="Layer 1"
                                      viewBox="0 0 986.06 250.15"
                                    >
                                      <defs>
                                        <style
                                          dangerouslySetInnerHTML={{
                                            __html:
                                              ".cls-1{stroke:#000;stroke-linecap:round;stroke-miterlimit:10;stroke-width:10px;}",
                                          }}
                                        />
                                      </defs>
                                      <path
                                        className="cls-1"
                                        d="M1104,159.89c-310.41-20.26-620.86-24.67-931.39.75-.2-1.38-.39-2.75-.59-4.13,2.07-.81,4.1-2.12,6.22-2.37,36.74-4.41,73.47-8.92,110.24-13,171.87-18.92,344.23-20,516.61-16.56,93.56,1.88,187.07,7.21,280.6,11,3.34.14,6.67,0,11.64,0-40.79-36.36-82.36-69-120.66-106.37l1.63-3.08c2.45,1.15,5.09,1.95,7.32,3.51q54.2,37.7,108.3,75.54c14.1,9.84,28.16,19.77,42.44,29.26,14,9.32,15.06,19.3,2.16,30.78A117.32,117.32,0,0,1,1117,180.76q-73.41,39.88-147.17,78.9a50.76,50.76,0,0,1-18.18,5.06c-2.55.27-6.9-2.78-7.73-5.43s.81-8,2.91-9.86c4.29-3.9,9.51-6.58,14.54-9.27q71.56-38.37,143.2-76.55C1104.34,162.37,1104.16,161.13,1104,159.89Z"
                                        transform="translate(-166.49 -19.59)"
                                      />
                                    </svg>{" "}
                                  </span>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="elementor-column elementor-col-25 elementor-inner-column elementor-element elementor-element-56cb9ec pxl-column-element-default pxl-column-overflow-hidden-no"
                    data-id="56cb9ec"
                    data-element_type="column"
                  >
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div
                        className="elementor-element elementor-element-8d6c91a elementor-invisible pxl-elementor-animate elementor-widget elementor-widget-pxl_fancy_box"
                        data-id="8d6c91a"
                        data-element_type="widget"
                        data-settings='{"_animation":"fadeInUp","_animation_delay":200}'
                        data-widget_type="pxl_fancy_box.default"
                      >
                        <div className="elementor-widget-container">
                          <div className="pxl-fancybox-wrap d-flex text-center layout-4">
                            <div className="fancybox-inner relative">
                              <div className="pxl-fancy-icon relative">
                                <span className="pxl-icon">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    id="Glyph"
                                    height={512}
                                    viewBox="0 0 32 32"
                                    width={512}
                                  >
                                    <path d="m13.693 7.654c-1.21-1.664-.821-5.654 1.307-5.654 1.032 0 1.872 1.178 1.979 2.684.57-1.206 2.009-2.867 3.021-2.282 1.307.754-.331 4.135-1.551 5.274-.768-.115-1.583-.176-2.449-.176-.812 0-1.581.053-2.307.154z" />
                                    <path d="m25 17c0-6-4.029-8-9-8s-9 2-9 8c0 4.336 1.976 7.833 1.07 12.621-.027.142.114.257.244.193l3.55-1.748c.085-.042.185-.042.271.001l3.729 1.864c.086.043.187.043.272 0l3.731-1.865c.084-.042.183-.043.267-.002l3.56 1.703c.129.062.266-.051.241-.192-.844-4.737 1.065-8.173 1.065-12.575zm-14 0c-.552 0-1-.448-1-1s.448-1 1-1 1 .448 1 1-.448 1-1 1zm7.865 2.416-2.632 4.212c-.107.172-.358.172-.465 0l-2.632-4.212c-.076-.122-.045-.289.07-.375 1.863-1.388 3.726-1.388 5.589 0 .115.086.146.253.07.375zm2.135-2.416c-.552 0-1-.448-1-1s.448-1 1-1 1 .448 1 1-.448 1-1 1z" />
                                  </svg>{" "}
                                </span>
                              </div>
                              <div className="pxl-fancybox-content relative">
                                <h4 className="title pxl-heading">
                                  Clean Chicken And Eggs{" "}
                                </h4>
                                <div className="divider" />
                                <div className="desc">
                                  Ultrices sagittis orci a scelerisque purus
                                  semper eget duis at. Sollicitudin nibh sit
                                  amet commodo nulla.{" "}
                                </div>
                                <a
                                  className="link-readmore d-inline-flex"
                                  href="https://demo.7iquid.com/donalfarm/services/clean-chicken-and-eggs/"
                                  target="_blank"
                                >
                                  {" "}
                                  <span className="icon-readmore d-inline-flex">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      id="Layer_1"
                                      data-name="Layer 1"
                                      viewBox="0 0 986.06 250.15"
                                    >
                                      <defs>
                                        <style
                                          dangerouslySetInnerHTML={{
                                            __html:
                                              ".cls-1{stroke:#000;stroke-linecap:round;stroke-miterlimit:10;stroke-width:10px;}",
                                          }}
                                        />
                                      </defs>
                                      <path
                                        className="cls-1"
                                        d="M1104,159.89c-310.41-20.26-620.86-24.67-931.39.75-.2-1.38-.39-2.75-.59-4.13,2.07-.81,4.1-2.12,6.22-2.37,36.74-4.41,73.47-8.92,110.24-13,171.87-18.92,344.23-20,516.61-16.56,93.56,1.88,187.07,7.21,280.6,11,3.34.14,6.67,0,11.64,0-40.79-36.36-82.36-69-120.66-106.37l1.63-3.08c2.45,1.15,5.09,1.95,7.32,3.51q54.2,37.7,108.3,75.54c14.1,9.84,28.16,19.77,42.44,29.26,14,9.32,15.06,19.3,2.16,30.78A117.32,117.32,0,0,1,1117,180.76q-73.41,39.88-147.17,78.9a50.76,50.76,0,0,1-18.18,5.06c-2.55.27-6.9-2.78-7.73-5.43s.81-8,2.91-9.86c4.29-3.9,9.51-6.58,14.54-9.27q71.56-38.37,143.2-76.55C1104.34,162.37,1104.16,161.13,1104,159.89Z"
                                        transform="translate(-166.49 -19.59)"
                                      />
                                    </svg>{" "}
                                  </span>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="elementor-column elementor-col-25 elementor-inner-column elementor-element elementor-element-e984c57 pxl-column-element-default pxl-column-overflow-hidden-no"
                    data-id="e984c57"
                    data-element_type="column"
                  >
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div
                        className="elementor-element elementor-element-47815df elementor-invisible pxl-elementor-animate elementor-widget elementor-widget-pxl_fancy_box"
                        data-id="47815df"
                        data-element_type="widget"
                        data-settings='{"_animation":"fadeInUp","_animation_delay":300}'
                        data-widget_type="pxl_fancy_box.default"
                      >
                        <div className="elementor-widget-container">
                          <div className="pxl-fancybox-wrap d-flex text-center layout-4">
                            <div className="fancybox-inner relative">
                              <div className="pxl-fancy-icon relative">
                                <span className="pxl-icon">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    height={512}
                                    viewBox="0 0 512 512"
                                    width={512}
                                  >
                                    <g id="_x33_3_Seed_Bag">
                                      <g>
                                        <path d="m447.138 463.576c-7.991-10.54-11.113-23.987-8.077-36.86 28.529-120.972 28.528-220.475-.004-341.449-3.015-12.784-.015-26.178 7.921-36.643 11.735-15.474 19.927-34.584 10.245-44.265-9.944-9.943-29.115-1.315-44.285 10.233-9.967 7.588-22.617 10.732-34.905 8.3-87.381-17.296-178.033-15.802-264.847 4.485-15.039-16.479-45.361-36.065-58.408-23.017-9.884 9.884-1.428 28.88 10.085 44.066 7.991 10.539 11.112 23.985 8.076 36.859-28.529 120.971-28.528 220.475.004 341.448 3.015 12.783.015 26.178-7.921 36.643-11.735 15.473-19.926 34.581-10.244 44.264 9.944 9.943 29.115 1.315 44.284-10.234 9.967-7.588 22.617-10.732 34.905-8.3 80.442 15.924 163.656 15.921 244.096-.007 12.194-2.414 24.788.614 34.684 8.136 15.435 11.73 34.752 20.126 44.475 10.404 9.885-9.883 1.429-28.878-10.084-44.063zm-63.873-93.333c0 17.999-14.642 32.641-32.641 32.641h-189.248c-17.999 0-32.641-14.642-32.641-32.641v-228.486c0-17.999 14.642-32.641 32.641-32.641h189.247c17.999 0 32.641 14.642 32.641 32.641v228.486z" />
                                        <path d="m350.625 119.996h-189.25c-12.018 0-21.761 9.742-21.761 21.761v228.487c0 12.018 9.743 21.761 21.761 21.761h189.25c12.018 0 21.761-9.743 21.761-21.761v-228.487c0-12.019-9.743-21.761-21.761-21.761zm-159.798 176.914c-22.74-22.74-16.538-65.772-16.538-65.772s20.292-2.937 40.366 2.557c-2.666 6.909-4.352 14.363-4.352 22.251 0 25.405 17.572 46.785 29.159 58.155-14.525-.435-35.198-3.754-48.635-17.191zm65.176 17.307s-34.821-26.085-34.822-58.253c-.001-32.167 34.817-58.183 34.817-58.183s34.821 26.021 34.822 58.189-34.817 58.247-34.817 58.247zm65.17-17.307c-13.437 13.437-34.11 16.755-48.635 17.19 11.588-11.37 29.16-32.75 29.16-58.155 0-7.888-1.686-15.342-4.352-22.251 20.074-5.494 40.366-2.557 40.366-2.557s6.201 43.033-16.539 65.773z" />
                                      </g>
                                    </g>
                                  </svg>{" "}
                                </span>
                              </div>
                              <div className="pxl-fancybox-content relative">
                                <h4 className="title pxl-heading">
                                  Fertilizer Products{" "}
                                </h4>
                                <div className="divider" />
                                <div className="desc">
                                  Ultrices sagittis orci a scelerisque purus
                                  semper eget duis at. Sollicitudin nibh sit
                                  amet commodo nulla.{" "}
                                </div>
                                <a
                                  className="link-readmore d-inline-flex"
                                  href="https://demo.7iquid.com/donalfarm/services/fertilizer-products/"
                                  target="_blank"
                                >
                                  {" "}
                                  <span className="icon-readmore d-inline-flex">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      id="Layer_1"
                                      data-name="Layer 1"
                                      viewBox="0 0 986.06 250.15"
                                    >
                                      <defs>
                                        <style
                                          dangerouslySetInnerHTML={{
                                            __html:
                                              ".cls-1{stroke:#000;stroke-linecap:round;stroke-miterlimit:10;stroke-width:10px;}",
                                          }}
                                        />
                                      </defs>
                                      <path
                                        className="cls-1"
                                        d="M1104,159.89c-310.41-20.26-620.86-24.67-931.39.75-.2-1.38-.39-2.75-.59-4.13,2.07-.81,4.1-2.12,6.22-2.37,36.74-4.41,73.47-8.92,110.24-13,171.87-18.92,344.23-20,516.61-16.56,93.56,1.88,187.07,7.21,280.6,11,3.34.14,6.67,0,11.64,0-40.79-36.36-82.36-69-120.66-106.37l1.63-3.08c2.45,1.15,5.09,1.95,7.32,3.51q54.2,37.7,108.3,75.54c14.1,9.84,28.16,19.77,42.44,29.26,14,9.32,15.06,19.3,2.16,30.78A117.32,117.32,0,0,1,1117,180.76q-73.41,39.88-147.17,78.9a50.76,50.76,0,0,1-18.18,5.06c-2.55.27-6.9-2.78-7.73-5.43s.81-8,2.91-9.86c4.29-3.9,9.51-6.58,14.54-9.27q71.56-38.37,143.2-76.55C1104.34,162.37,1104.16,161.13,1104,159.89Z"
                                        transform="translate(-166.49 -19.59)"
                                      />
                                    </svg>{" "}
                                  </span>
                                </a>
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
        </div>
      </section>
      <section
        className="elementor-section elementor-top-section elementor-element elementor-element-1013cbe elementor-section-boxed elementor-section-height-default elementor-section-height-default pxl-section-static-pos-no pxl-section-overflow-hidden-no pxl-container-margin-auto-no"
        data-id="1013cbe"
        data-element_type="section"
      >
        <div className="elementor-container elementor-column-gap-default ">
          <div
            className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-a2b1499 pxl-column-element-default pxl-column-overflow-hidden-no"
            data-id="a2b1499"
            data-element_type="column"
          >
            <div className="elementor-widget-wrap elementor-element-populated">
              <div
                className="elementor-element elementor-element-dc6c76f elementor-widget elementor-widget-pxl_image"
                data-id="dc6c76f"
                data-element_type="widget"
                data-widget_type="pxl_image.default"
              >
                <div className="elementor-widget-container">
                  {/* <div id="pxl_image-dc6c76f-5975"
                      class="pxl-image-wg d-flex default pxl-bg-parallax pxl-pll-transform">
                      <img loading="lazy" decoding="async" width="554" height="740"
                          src="https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/08/h1-img2.webp"
                          class="attachment-full size-full wp-image-6230" alt=""
                          srcset="https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/08/h1-img2.webp 554w, https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/08/h1-img2-550x735.webp 550w, https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/08/h1-img2-532x710.webp 532w"
                          sizes="(max-width: 554px) 100vw, 554px" />
                      <div class="parallax-inner" data-parallax='{"y":-28}'
                          style="--pxl-image-bg-parallax-inner: url(https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/08/h1-img2.webp)">
                      </div>
                  </div> */}
                </div>
              </div>
              <div
                data-parallax='{"y":"52"}'
                className="elementor-element elementor-element-0406398 elementor-widget__width-auto custom-style pxl-video-layout-1 elementor-invisible pxl-elementor-animate elementor-widget elementor-widget-pxl_video"
                data-element_type="widget"
                data-settings='{"_animation":"zoomInLeft"}'
                data-widget_type="pxl_video.default"
              >
                <div className="elementor-widget-container">
                  <div className="pxl-video-player relative  btn-style-df layout-1">
                    <div
                      className="pxl-video-lightbox "
                      data-elementor-open-lightbox="yes"
                      data-elementor-lightbox='{"type":"video","videoType":"youtube","url":"https:\/\/www.youtube.com\/embed\/SF4aHwxHtZ0?feature=oembed&loop=0&controls=1&mute=0&rel=0&modestbranding=0","modalOptions":{"id":"pxl-lightbox-0406398","entranceAnimation":"fadeInUp","entranceAnimation_tablet":"","entranceAnimation_mobile":"","videoAspectRatio":"169"}}'
                    >
                      <div className="btn-video-wrap d-flex-wrap align-items-center">
                        <div className="pxl-video-btn text-center elementor-animation-pulse-shrink">
                          <span className="pxl-icon pxli-play" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-2ad56e7 pxl-column-element-default pxl-column-overflow-hidden-no"
            data-id="2ad56e7"
            data-element_type="column"
          >
            <div className="elementor-widget-wrap elementor-element-populated">
              <div
                className="elementor-element elementor-element-4eec38d elementor-widget elementor-widget-pxl_heading"
                data-id="4eec38d"
                data-element_type="widget"
                data-widget_type="pxl_heading.default"
              >
                <div className="elementor-widget-container">
                  <div className="pxl-heading-wrap d-flex">
                    <div className="pxl-heading-inner  ">
                      <div className="heading-subtitle has-img pxl-draw-from-left">
                        <img
                          decoding="async"
                          className="img-before"
                          src="https://demo.7iquid.com/donalfarm/wp-content/uploads/2024/06/pxl-heading-shap.webp"
                        />
                        <span className="subtitle-text  pxl-split-text split-in-right">
                          Why Choose DonalFarm?
                        </span>
                      </div>
                      <h2 className="heading-title">
                        Our Crops Are Grown With Wonderful Love Of Nature{"{"}"
                        "{"}"}
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="elementor-element elementor-element-339f641 elementor-widget elementor-widget-pxl_text_editor"
                data-id="339f641"
                data-element_type="widget"
                data-widget_type="pxl_text_editor.default"
              >
                <div className="elementor-widget-container">
                  <div
                    id="pxl_text_editor-339f641-8161"
                    className="pxl-text-editor-wrap d-flex "
                  >
                    <div className="pxl-text-editor elementor-clearfix">
                      <p>
                        Wendell Berry said it best when he said that “eating is
                        an agricultural act.” Our mission is to change the food
                        system by providing a healthy, fresh alternative to
                        industrial food. Large-scale agriculture often uses
                        pesticides, herbicides, genetic modification.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="elementor-element elementor-element-e7db99f elementor-widget elementor-widget-pxl_button"
                data-id="e7db99f"
                data-element_type="widget"
                data-widget_type="pxl_button.default"
              >
                <div className="elementor-widget-container">
                  <div
                    id="pxl_button-e7db99f-1439"
                    className="pxl-button-wrapper d-flex align-items-center"
                  >
                    <a
                      href="https://demo.7iquid.com/donalfarm/our-farm-history/"
                      className="pxl-btn default icon-ps-right has-icon"
                    >
                      <span className="pxl-button-text">
                        More Why Choose Us
                      </span>
                      <span className="pxl-icon">
                        <span
                          aria-hidden="true"
                          className="pxl-button-icon right pxli pxli-angle-right2"
                        />
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="elementor-section elementor-top-section elementor-element elementor-element-a7d2304 elementor-section-boxed elementor-section-height-default elementor-section-height-default pxl-section-static-pos-no pxl-section-overflow-hidden-no pxl-container-margin-auto-no"
        data-id="a7d2304"
        data-element_type="section"
      >
        <div className="elementor-container elementor-column-gap-default ">
          <div
            className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-6285c30 pxl-column-element-default pxl-column-overflow-hidden-no"
            data-id="6285c30"
            data-element_type="column"
          >
            <div className="elementor-widget-wrap elementor-element-populated">
              <div
                className="elementor-element elementor-element-188b511 pxl-swiper-arrows-laptop-false pxl-swiper-dots-laptop-false pxl-swiper-dots-laptop-bullets pxl-swiper-dots-tablet-true pxl-swiper-dots-tablet_extra-true pxl-swiper-arrows-false pxl-swiper-dots-false pxl-swiper-dots-bullets elementor-widget elementor-widget-pxl_fancybox_carousel"
                data-id="188b511"
                data-element_type="widget"
                data-widget_type="pxl_fancybox_carousel.default"
              >
                <div className="elementor-widget-container">
                  <div className="pxl-swiper-slider pxl-fancybox-carousel layout-3">
                    <div className="pxl-swiper-slider-wrap pxl-carousel-inner overflow-hidden">
                      <div
                        className="pxl-swiper-container"
                        dir="ltr"
                        data-settings='{"slide_direction":"horizontal","slide_percolumn":1,"slide_mode":"slide","slides_to_show_xxl":3,"slides_to_show":3,"slides_to_show_lg":2.29999999999999982236431605997495353221893310546875,"slides_to_show_md":2.29999999999999982236431605997495353221893310546875,"slides_to_show_sm":1.8000000000000000444089209850062616169452667236328125,"slides_to_show_xs":1.600000000000000088817841970012523233890533447265625,"slides_to_scroll":1,"slides_gutter":90,"slides_gutter_xl":60,"slides_gutter_lg":40,"slides_gutter_md":40,"slides_gutter_sm":40,"slides_gutter_xs":40,"center_slide":false,"loop":true,"pause_on_hover":false,"autoplay":false,"pause_on_interaction":true,"delay":5000,"speed":500,"dots_style":"bullets","set_timeout":true}'
                      >
                        <div className="pxl-swiper-wrapper swiper-wrapper">
                          <div className="pxl-swiper-slide swiper-slide">
                            <div className="fancybox-inner icon-hover relative elementor-repeater-item-32989bb">
                              <div className="pxl-fancy-icon relative">
                                <span className="pxl-icon">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 512 512"
                                  >
                                    <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path>
                                  </svg>{" "}
                                </span>
                              </div>
                              <div className="pxl-fancybox-content">
                                <h4 className="title pxl-heading">
                                  100% Organic Products
                                </h4>
                                <div className="desc">
                                  Ultrices sagittis orci a scelerisque purus
                                  semper eget duis at. Sollicitudin nibh sit
                                  amet commodo nulla.
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="pxl-swiper-slide swiper-slide">
                            <div className="fancybox-inner icon-hover relative elementor-repeater-item-44ae3a1">
                              <div className="pxl-fancy-icon relative">
                                <span className="pxl-icon">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 512 512"
                                  >
                                    <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path>
                                  </svg>{" "}
                                </span>
                              </div>
                              <div className="pxl-fancybox-content">
                                <h4 className="title pxl-heading">
                                  Absolute Quality
                                </h4>
                                <div className="desc">
                                  Ultrices sagittis orci a scelerisque purus
                                  semper eget duis at. Sollicitudin nibh sit
                                  amet commodo nulla.
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="pxl-swiper-slide swiper-slide">
                            <div className="fancybox-inner icon-hover relative elementor-repeater-item-fa72cde">
                              <div className="pxl-fancy-icon relative">
                                <span className="pxl-icon">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 512 512"
                                  >
                                    <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path>
                                  </svg>{" "}
                                </span>
                              </div>
                              <div className="pxl-fancybox-content">
                                <h4 className="title pxl-heading">
                                  Environmentally Friendly
                                </h4>
                                <div className="desc">
                                  Ultrices sagittis orci a scelerisque purus
                                  semper eget duis at. Sollicitudin nibh sit
                                  amet commodo nulla.
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="pxl-swiper-slide swiper-slide">
                            <div className="fancybox-inner icon-hover relative elementor-repeater-item-e47a06b">
                              <div className="pxl-fancy-icon relative">
                                <span className="pxl-icon">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 512 512"
                                  >
                                    <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path>
                                  </svg>{" "}
                                </span>
                              </div>
                              <div className="pxl-fancybox-content">
                                <h4 className="title pxl-heading">
                                  100% Organic Products
                                </h4>
                                <div className="desc">
                                  Ultrices sagittis orci a scelerisque purus
                                  semper eget duis at. Sollicitudin nibh sit
                                  amet commodo nulla.
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="pxl-swiper-dots style-bullets" />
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

export default Home;
