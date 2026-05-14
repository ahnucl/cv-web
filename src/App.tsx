import "./index.css";

function App() {
  return (
    <div className="w-full max-w-[680px] xl:max-w-[744px] flex flex-col gap-4">
      <header>
        <h1 className="text-2xl font-bold">Leonardo Almeida Cunha</h1>
        <div className="text-sm text-neutral-dark">
          <span>Brasília, Federal District, Brazil (GMT-3)</span>
        </div>
        <div className="text-sm text-neutral-dark">
          <span>+55 61 98633-0114</span>
        </div>
        <div className="text-sm text-neutral-dark">
          <span>lalmcunha@gmail.com</span>
        </div>
      </header>

      <section
        aria-labelledby="overview-title"
        className="grow w-full flex flex-col gap-6"
      >
        <div className="flex flex-col gap-2">
          <div className="flex flex-grow items-center h-fit">
            <div className="flex gap-3 items-center w-full">
              <h3
                id="overview-title"
                className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest"
              >
                Overview
              </h3>
            </div>
          </div>
          <div className="flex flex-col gap-6 md:gap-2">
            {/* <div className="flex flex-col md:flex-row gap-2 md:gap-6">
              <span className="font-inter whitespace-pre-wrap text-xs leading-[1.125rem] font-normal text-neutral-dark md:py-[10px] w-[100px] shrink-0 md:mt-[12.5px]">
                Open to roles
              </span>
              <div className="flex flex-row md:gap-6">
                <div className="flex flex-wrap gap-2  md:p-3">
                  <div
                    role="listitem"
                    aria-label="Full-stack Developer"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest py-2 px-3"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Full-stack Developer
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Front-end Developer"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest py-2 px-3"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Front-end Developer
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Back-end Developer"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest py-2 px-3"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Back-end Developer
                    </span>
                  </div>
                </div>
                <button
                  className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2 ml-auto md:mt-[12.5px]"
                  type="button"
                >
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                    style={{ height: "16px", width: "16px" }}
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                    ></path>
                  </svg>
                  <span className="hidden sm:block">Edit</span>
                </button>
              </div>
            </div> */}
            <div className="flex flex-col md:flex-row gap-2 md:gap-6">
              <div className="md:h-12 flex items-center md:py-[10px] flex-shrink-0 w-[100px]">
                <span className="font-inter whitespace-pre-wrap text-xs leading-[1.125rem] font-normal text-neutral-dark">
                  Main skills
                </span>
              </div>
              <div className="flex flex-wrap gap-2 md:p-3">
                <div className="flex gap-1 items-center">
                  <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                    Next.js
                  </span>
                  <div className="bg-neutral-lightest rounded-full flex items-center py-1 px-3">
                    <span className="font-inter whitespace-pre-wrap text-xs font-normal leading-4">
                      5 yrs.
                    </span>
                  </div>
                </div>
                <div className="flex gap-1 items-center">
                  <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                    Node.js
                  </span>
                  <div className="bg-neutral-lightest rounded-full flex items-center py-1 px-3">
                    <span className="font-inter whitespace-pre-wrap text-xs font-normal leading-4">
                      5 yrs.
                    </span>
                  </div>
                </div>
                <div className="flex gap-1 items-center">
                  <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                    React.js
                  </span>
                  <div className="bg-neutral-lightest rounded-full flex items-center py-1 px-3">
                    <span className="font-inter whitespace-pre-wrap text-xs font-normal leading-4">
                      5 yrs.
                    </span>
                  </div>
                </div>
                <div className="flex gap-1 items-center">
                  <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                    Tailwind CSS
                  </span>
                  <div className="bg-neutral-lightest rounded-full flex items-center py-1 px-3">
                    <span className="font-inter whitespace-pre-wrap text-xs font-normal leading-4">
                      5 yrs.
                    </span>
                  </div>
                </div>
                <div className="flex gap-1 items-center">
                  <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                    TypeScript
                  </span>
                  <div className="bg-neutral-lightest rounded-full flex items-center py-1 px-3">
                    <span className="font-inter whitespace-pre-wrap text-xs font-normal leading-4">
                      5 yrs.
                    </span>
                  </div>
                </div>
                <div className="flex gap-1 items-center">
                  <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                    Python
                  </span>
                  <div className="bg-neutral-lightest rounded-full flex items-center py-1 px-3">
                    <span className="font-inter whitespace-pre-wrap text-xs font-normal leading-4">
                      2 yrs.
                    </span>
                  </div>
                </div>
                <div className="flex gap-1 items-center">
                  <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                    FastAPI
                  </span>
                  <div className="bg-neutral-lightest rounded-full flex items-center py-1 px-3">
                    <span className="font-inter whitespace-pre-wrap text-xs font-normal leading-4">
                      2 yrs.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-wrap mb-4">
          <div className="flex flex-col shrink-0 gap-2">
            <span className="font-inter whitespace-pre-wrap font-normal text-neutral-dark text-xs sm:text-sm">
              Bio
            </span>
            <h3 className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest block sm:hidden text-neutral-darkest">
              <div className="flex flex-row gap-6">
                <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-sm md:text-base leading-6 md:leading-6 text-neutral-darkest font-normal">
                  <p className="text-inherit overflow-hidden text-ellipsis">
                    My name is Leonardo. I have degrees in Control and
                    Automation Engineering as well as in Systems Analysis and
                    Development. Over the past 5 to 6 years, I’ve gained
                    experience with ReactJS, NextJS, and TypeScript, focusing on
                    building applications that add value for clients and are
                    enjoyable to maintain. Due to the needs of my current
                    employer, I’ve also worked with other technologies that were
                    initially outside my skill set, such as VueJs, Python, PHP
                    with Zend, and more recently PHP with Laravel and Angular. I
                    usually work in a Linux environment and also deploy projects
                    to Linux servers, using Nginx and/or Docker. I believe I
                    adapt and learn quickly and that I consistently deliver
                    results, which I believe is why I’ve been trusted to work on
                    multiple projects with different technologies as needed. I
                    aim to deepen my knowledge in the technologies I enjoy and
                    in the English language, while continuing to deliver results
                    and contribute to the team both technically and personally.
                  </p>
                </div>
                {/* <button
                  className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2 ml-auto"
                  type="button"
                >
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                    style={{ height: "16px", width: "16px" }}
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                    ></path>
                  </svg>
                  <span className="hidden sm:block">Edit</span>
                </button> */}
              </div>
            </h3>
            <h3 className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest hidden sm:block text-neutral-darkest">
              <div className="flex flex-row gap-6">
                <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-sm md:text-base leading-6 md:leading-6 text-neutral-darkest font-normal">
                  <p className="text-inherit overflow-hidden text-ellipsis">
                    My name is Leonardo. I have degrees in Control and
                    Automation Engineering as well as in Systems Analysis and
                    Development. Over the past 5 to 6 years, I’ve gained
                    experience with ReactJS, NextJS, and TypeScript, focusing on
                    building applications that add value for clients and are
                    enjoyable to maintain. Due to the needs of my current
                    employer, I’ve also worked with other technologies that were
                    initially outside my skill set, such as VueJs, Python, PHP
                    with Zend, and more recently PHP with Laravel and Angular. I
                    usually work in a Linux environment and also deploy projects
                    to Linux servers, using Nginx and/or Docker. I believe I
                    adapt and learn quickly and that I consistently deliver
                    results, which I believe is why I’ve been trusted to work on
                    multiple projects with different technologies as needed. I
                    aim to deepen my knowledge in the technologies I enjoy and
                    in the English language, while continuing to deliver results
                    and contribute to the team both technically and personally.
                  </p>
                </div>
                {/* <button
                  className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2 ml-auto"
                  type="button"
                >
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                    style={{ height: "16px", width: "16px" }}
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                    ></path>
                  </svg>
                  <span className="hidden sm:block">Edit</span>
                </button> */}
              </div>
            </h3>
          </div>
        </div>
      </section>

      {/* <section
        aria-labelledby="pay-rate-title"
        className="mb-8 sm:mb-16 grow w-full print:mb-6"
      >
        <div className="flex-wrap sm:mb-10 mb-8">
          <div className="flex flex-grow items-center h-fit">
            <div className="flex gap-3 items-center w-full">
              <h3
                id="pay-rate-title"
                className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest"
              >
                Pay rate
              </h3>
            </div>
            <button
              className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2"
              type="button"
            >
              <svg
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
                style={{ height: "16px", width: "16px" }}
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                ></path>
              </svg>
              <span className="hidden sm:block">Edit</span>
            </button>
          </div>
        </div>
        <div className="flex-wrap sm:mb-10 mb-8">
          <div className="flex flex-col shrink-0 gap-2">
            <span className="font-inter whitespace-pre-wrap font-normal text-neutral-dark text-xs sm:text-sm">
              Pay rate (USD)
            </span>
            <h3 className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest block sm:hidden text-neutral-medium">
              <div className="flex flex-wrap gap-2 ">
                <div
                  role="listitem"
                  aria-label="$4,000 - $30,000 / month"
                  className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                >
                  <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                    $4,000 - $30,000 / month
                  </span>
                </div>
                <div
                  role="listitem"
                  aria-label="$25 - $200 / hour"
                  className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                >
                  <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                    $25 - $200 / hour
                  </span>
                </div>
              </div>
            </h3>
            <h3 className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest hidden sm:block text-neutral-medium">
              <div className="flex flex-wrap gap-2 ">
                <div
                  role="listitem"
                  aria-label="$4,000 - $30,000 / month"
                  className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                >
                  <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                    $4,000 - $30,000 / month
                  </span>
                </div>
                <div
                  role="listitem"
                  aria-label="$25 - $200 / hour"
                  className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                >
                  <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                    $25 - $200 / hour
                  </span>
                </div>
              </div>
            </h3>
          </div>
        </div>
      </section> */}

      <section aria-labelledby="work-experience-title" className="grow w-full">
        <div className="flex-wrap mb-4">
          <div className="flex flex-grow items-center h-fit">
            <div className="flex gap-3 items-center w-full">
              <h3
                id="work-experience-title"
                className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest font-medium"
              >
                Work experience
              </h3>
              <div className="flex flex-wrap gap-2 ">
                <div
                  role="listitem"
                  aria-label="9.5 years of exp."
                  className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest !text-xs !py-0 h-6"
                >
                  <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                    7.5 years of exp.
                  </span>
                </div>
                {/* <div
                  role="listitem"
                  aria-label="2 years in people management"
                  className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest !text-xs !py-0 h-6"
                >
                  <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                    2 years in people management
                  </span>
                </div> */}
              </div>
            </div>
            {/* <button
              className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2"
              type="button"
            >
              <svg
                fill="none"
                viewBox="0 0 24 24"
                style={{ height: "16px", width: "16px" }}
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M5 12h14m-7-7v14"
                ></path>
              </svg>
              <span className="hidden sm:block">Add new</span>
            </button> */}
          </div>
        </div>
        <div className="flex-wrap mb-4 ">
          <ul className="flex flex-col gap-10">
            <div
              aria-label="Work experience at Comunix Tecnologia - Jul 2022 - present"
              className="flex items-start justify-center gap-8"
            >
              {/* <div
                aria-hidden="true"
                className="relative overflow-hidden self-start rounded-md min-h-[48px] min-w-[48px]"
              >
                <div
                  className="blur-md bg-no-repeat bg-center bg-[length:200%] flex items-center justify-center h-12 w-12"
                  //     style="
                  //   background-image: url('https://www.google.com/s2/favicons?domain=https://www.comunix.net.br/&amp;sz=16');
                  // "
                ></div>
                <div className="absolute top-0 left-0 flex w-full h-full items-center justify-center">
                  <div className="flex items-center justify-center rounded h-8 w-8 bg-white">
                    <img
                      src="https://www.google.com/s2/favicons?domain=https://www.comunix.net.br/&amp;sz=16"
                      className="rounded-sm"
                      alt=""
                    />
                  </div>
                </div>
              </div> */}
              <div className="flex-grow flex flex-col items-stretch justify-start gap-[10px] w-[calc(100%-80px)]">
                <div className="flex-grow flex flex-col gap-1 mb-0">
                  <div className="flex-grow flex flex-row items-center justify-between">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                      <h4 className="font-inter font-medium tracking-[-0.01em] text-sm md:text-base text-neutral-darkest flex">
                        Software development lead
                      </h4>
                    </div>
                    {/* <button
                      className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2"
                      type="button"
                    >
                      <svg
                        width="24"
                        height="24"
                        fill="none"
                        viewBox="0 0 24 24"
                        style={{ height: "16px", width: "16px" }}
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                        ></path>
                      </svg>
                      <span className="hidden sm:block">Edit</span>
                    </button> */}
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-sm md:text-base leading-6 md:leading-6 text-neutral-dark font-normal block sm:hidden">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Jul 2022 - present • 3 yr 1 mos
                    </p>
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-dark font-normal hidden sm:block">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Jul 2022 - present • 3 yr 1 mos
                    </p>
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-darkest font-normal !text-neutral-dark">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      <a
                        href="https://www.comunix.net.br/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer text-info-medium hover:text-info-light !text-neutral-dark"
                      >
                        Comunix Tecnologia
                      </a>
                      • Brasília, Distrito Federal, BRA
                    </p>
                  </div>
                </div>
                <div
                  id="rdw-wrapper-5704"
                  className="rdw-editor-wrapper"
                  aria-label="rdw-wrapper"
                >
                  <div className="w-full !h-auto !text-sm rdw-editor-main">
                    <div className="DraftEditor-root">
                      <div className="DraftEditor-editorContainer">
                        <div
                          aria-label="rdw-editor"
                          className="public-DraftEditor-content"
                          contentEditable="false"
                          spellCheck="true"
                          style={{
                            outline: "none",
                            userSelect: "text",
                            whiteSpace: "pre-wrap",
                            overflowWrap: "break-word",
                          }}
                        >
                          <div data-contents="true">
                            <div
                              className=""
                              data-block="true"
                              data-editor="rbga"
                              data-offset-key="e71vn-0-0"
                            >
                              <div
                                data-offset-key="e71vn-0-0"
                                className="public-DraftStyleDefault-block public-DraftStyleDefault-ltr"
                              >
                                <span data-offset-key="e71vn-0-0">
                                  <span data-text="true">
                                    Right now I develop new features and
                                    maintain a contact center manager app and a
                                    CRM app. I started on the company working on
                                    a omnichannel app that is distributed on
                                    some components both on front and backend. I
                                    also helped and guided colleagues working on
                                    those projects so we could fix issues and
                                    meet customers expactations, sometimes
                                    working closely with third party teams.
                                  </span>
                                </span>
                              </div>
                            </div>
                            <div
                              className=""
                              data-block="true"
                              data-editor="rbga"
                              data-offset-key="df9gu-0-0"
                            >
                              <div
                                data-offset-key="df9gu-0-0"
                                className="public-DraftStyleDefault-block public-DraftStyleDefault-ltr"
                              >
                                <span data-offset-key="df9gu-0-0">
                                  <span data-text="true">
                                    We work on linux systems, deploying and
                                    maintaining applications directly on our
                                    servers or customer's.
                                  </span>
                                </span>
                              </div>
                            </div>
                            <div
                              className=""
                              data-block="true"
                              data-editor="rbga"
                              data-offset-key="1t096-0-0"
                            >
                              <div
                                data-offset-key="1t096-0-0"
                                className="public-DraftStyleDefault-block public-DraftStyleDefault-ltr"
                              >
                                <span data-offset-key="1t096-0-0">
                                  <span data-text="true">
                                    I had no experience on this business but
                                    managed to learn terms and processes by
                                    asking co-workers and analysing the
                                    codebase. I believe that shows my ability to
                                    adapt and learn.
                                  </span>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 ">
                  <div
                    role="listitem"
                    aria-label="React.js"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      React.js
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Node.js"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Node.js
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Express.js"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Express.js
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Tailwind CSS (Framework)"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Tailwind CSS (Framework)
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Chakra UI"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Chakra UI
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="AngularJS"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      AngularJS
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="PHP"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      PHP
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Laravel"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Laravel
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Git"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Git
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Docker"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Docker
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Linux"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Linux
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="PostgreSQL"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      PostgreSQL
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              aria-label="Work experience at Senado Federal - Jun 2020 - Jul 2022"
              className="flex items-start justify-center gap-8"
            >
              {/* <div
                aria-hidden="true"
                className="relative overflow-hidden self-start rounded-md min-h-[48px] min-w-[48px]"
              >
                <div
                  className="blur-md bg-no-repeat bg-center bg-[length:200%] flex items-center justify-center h-12 w-12"
                  //     style="
                  //   background-image: url('https://www.google.com/s2/favicons?domain=https://www12.senado.leg.br/hpsenado&amp;sz=16');
                  // "
                ></div>
                <div className="absolute top-0 left-0 flex w-full h-full items-center justify-center">
                  <div className="flex items-center justify-center rounded h-8 w-8 bg-white">
                    <img
                      src="https://www.google.com/s2/favicons?domain=https://www12.senado.leg.br/hpsenado&amp;sz=16"
                      className="rounded-sm"
                      alt=""
                    />
                  </div>
                </div>
              </div> */}
              <div className="flex-grow flex flex-col items-stretch justify-start gap-[10px] w-[calc(100%-80px)]">
                <div className="flex-grow flex flex-col gap-1 mb-0">
                  <div className="flex-grow flex flex-row items-center justify-between">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                      <h4 className="font-inter font-medium tracking-[-0.01em] text-sm md:text-base text-neutral-darkest flex">
                        Web administrator
                      </h4>
                    </div>
                    {/* <button
                      className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2"
                      type="button"
                    >
                      <svg
                        width="24"
                        height="24"
                        fill="none"
                        viewBox="0 0 24 24"
                        style={{ height: "16px", width: "16px" }}
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                        ></path>
                      </svg>
                      <span className="hidden sm:block">Edit</span>
                    </button> */}
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-sm md:text-base leading-6 md:leading-6 text-neutral-dark font-normal block sm:hidden">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Jun 2020 - Jul 2022 • 2 yr 2 mos
                    </p>
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-dark font-normal hidden sm:block">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Jun 2020 - Jul 2022 • 2 yr 2 mos
                    </p>
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-darkest font-normal !text-neutral-dark">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      <a
                        href="https://www12.senado.leg.br/hpsenado"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer text-info-medium hover:text-info-light !text-neutral-dark"
                      >
                        Senado Federal
                      </a>
                      • Brasília, Distrito Federal, BRA
                    </p>
                  </div>
                </div>
                <div
                  id="rdw-wrapper-6722"
                  className="rdw-editor-wrapper"
                  aria-label="rdw-wrapper"
                >
                  <div className="w-full !h-auto !text-sm rdw-editor-main">
                    <div className="DraftEditor-root">
                      <div className="DraftEditor-editorContainer">
                        <div
                          aria-label="rdw-editor"
                          className="public-DraftEditor-content"
                          contentEditable="false"
                          spellCheck="true"
                          style={{
                            outline: "none",
                            userSelect: "text",
                            whiteSpace: "pre-wrap",
                            overflowWrap: "break-word",
                          }}
                        >
                          <div data-contents="true">
                            <div
                              className=""
                              data-block="true"
                              data-editor="657uv"
                              data-offset-key="b93h0-0-0"
                            >
                              <div
                                data-offset-key="b93h0-0-0"
                                className="public-DraftStyleDefault-block public-DraftStyleDefault-ltr"
                              >
                                <span data-offset-key="b93h0-0-0">
                                  <span data-text="true">
                                    The base platform was the python CMS Plone.
                                    I worked creating custom apps and views with
                                    React for some sites and custom contents
                                    used on the CMS. I also worked on internal
                                    products used by the CMS itself to extend
                                    its functionality.
                                  </span>
                                </span>
                              </div>
                            </div>
                            <div
                              className=""
                              data-block="true"
                              data-editor="657uv"
                              data-offset-key="2deqv-0-0"
                            >
                              <div
                                data-offset-key="2deqv-0-0"
                                className="public-DraftStyleDefault-block public-DraftStyleDefault-ltr"
                              >
                                <span data-offset-key="2deqv-0-0">
                                  <span data-text="true">
                                    We had an organized workflow with daily
                                    meetings and kandban board. Our deploy was
                                    automated on bitbucket.
                                  </span>
                                </span>
                              </div>
                            </div>
                            <div
                              className=""
                              data-block="true"
                              data-editor="657uv"
                              data-offset-key="t6sh-0-0"
                            >
                              <div
                                data-offset-key="t6sh-0-0"
                                className="public-DraftStyleDefault-block public-DraftStyleDefault-ltr"
                              >
                                <span data-offset-key="t6sh-0-0">
                                  <br data-text="true" />
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 ">
                  <div
                    role="listitem"
                    aria-label="React.js"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      React.js
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Linux"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Linux
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Python"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Python
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="FastAPI"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      FastAPI
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Plone CMS"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Plone CMS
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Git"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Git
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="HTML"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      HTML
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="CSS"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      CSS
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              aria-label="Work experience at Sicoob - Aug 2019 - Jun 2020"
              className="flex items-start justify-center gap-8"
            >
              {/* <div
                aria-hidden="true"
                className="relative overflow-hidden self-start rounded-md min-h-[48px] min-w-[48px]"
              >
                <div
                  className="blur-md bg-no-repeat bg-center bg-[length:200%] flex items-center justify-center h-12 w-12"
                  //     style="
                  //   background-image: url('https://www.google.com/s2/favicons?domain=https://www.sicoob.com.br/&amp;sz=16');
                  // "
                ></div>
                <div className="absolute top-0 left-0 flex w-full h-full items-center justify-center">
                  <div className="flex items-center justify-center rounded h-8 w-8 bg-white">
                    <img
                      src="https://www.google.com/s2/favicons?domain=https://www.sicoob.com.br/&amp;sz=16"
                      className="rounded-sm"
                      alt=""
                    />
                  </div>
                </div>
              </div> */}
              <div className="flex-grow flex flex-col items-stretch justify-start gap-[10px] w-[calc(100%-80px)] print:break-inside-avoid-page">
                <div className="flex-grow flex flex-col gap-1 mb-0">
                  <div className="flex-grow flex flex-row items-center justify-between">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                      <h4 className="font-inter font-medium tracking-[-0.01em] text-sm md:text-base text-neutral-darkest flex">
                        Analyst developer
                      </h4>
                    </div>
                    {/* <button
                      className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2"
                      type="button"
                    >
                      <svg
                        width="24"
                        height="24"
                        fill="none"
                        viewBox="0 0 24 24"
                        style={{ height: "16px", width: "16px" }}
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                        ></path>
                      </svg>
                      <span className="hidden sm:block">Edit</span>
                    </button> */}
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-sm md:text-base leading-6 md:leading-6 text-neutral-dark font-normal block sm:hidden">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Aug 2019 - Jun 2020 • 11 mos
                    </p>
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-dark font-normal hidden sm:block">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Aug 2019 - Jun 2020 • 11 mos
                    </p>
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-darkest font-normal !text-neutral-dark">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      <a
                        href="https://www.sicoob.com.br/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer text-info-medium hover:text-info-light !text-neutral-dark"
                      >
                        Sicoob
                      </a>
                      • Brasília, Distrito Federal, BRA
                    </p>
                  </div>
                </div>
                <div
                  id="rdw-wrapper-2539"
                  className="rdw-editor-wrapper"
                  aria-label="rdw-wrapper"
                >
                  <div className="w-full !h-auto !text-sm rdw-editor-main">
                    <div className="DraftEditor-root">
                      <div className="DraftEditor-editorContainer">
                        <div
                          aria-label="rdw-editor"
                          className="public-DraftEditor-content"
                          contentEditable="false"
                          spellCheck="true"
                          style={{
                            outline: "none",
                            userSelect: "text",
                            whiteSpace: "pre-wrap",
                            overflowWrap: "break-word",
                          }}
                        >
                          <div data-contents="true">
                            <div
                              className=""
                              data-block="true"
                              data-editor="f2juf"
                              data-offset-key="fejkf-0-0"
                            >
                              <div
                                data-offset-key="fejkf-0-0"
                                className="public-DraftStyleDefault-block public-DraftStyleDefault-ltr"
                              >
                                <span data-offset-key="fejkf-0-0">
                                  <span data-text="true">
                                    I started working on the middle of an
                                    application server migration from JBoss to
                                    WebSphere (IBM). It was a very complex
                                    legacy system and I mainly developed some
                                    tests for one application to achieve a
                                    coverage metric.
                                  </span>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 ">
                  <div
                    role="listitem"
                    aria-label="Java"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Java
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Git"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Git
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="ActionScript"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      ActionScript
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="JUnit"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      JUnit
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Jboss"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Jboss
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="WebSphere Application Server"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      WebSphere Application Server
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              aria-label="Work experience at Tribunal de Contas da União - Apr 2018 - Aug 2019"
              className="flex items-start justify-center gap-8"
            >
              {/* <div
                aria-hidden="true"
                className="relative overflow-hidden self-start rounded-md min-h-[48px] min-w-[48px]"
              >
                <div
                  className="blur-md bg-no-repeat bg-center bg-[length:200%] flex items-center justify-center h-12 w-12"
                  //     style="
                  //   background-image: url('https://www.google.com/s2/favicons?domain=https://portal.tcu.gov.br/&amp;sz=16');
                  // "
                ></div>
                <div className="absolute top-0 left-0 flex w-full h-full items-center justify-center">
                  <div className="flex items-center justify-center rounded h-8 w-8 bg-white">
                    <img
                      src="https://www.google.com/s2/favicons?domain=https://portal.tcu.gov.br/&amp;sz=16"
                      className="rounded-sm"
                      alt=""
                    />
                  </div>
                </div>
              </div> */}
              <div className="flex-grow flex flex-col items-stretch justify-start gap-[10px] w-[calc(100%-80px)]">
                <div className="flex-grow flex flex-col gap-1 mb-0">
                  <div className="flex-grow flex flex-row items-center justify-between">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                      <h4 className="font-inter font-medium tracking-[-0.01em] text-sm md:text-base text-neutral-darkest flex">
                        Intern
                      </h4>
                    </div>
                    {/* <button
                      className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2"
                      type="button"
                    >
                      <svg
                        width="24"
                        height="24"
                        fill="none"
                        viewBox="0 0 24 24"
                        style={{ height: "16px", width: "16px" }}
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                        ></path>
                      </svg>
                      <span className="hidden sm:block">Edit</span>
                    </button> */}
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-sm md:text-base leading-6 md:leading-6 text-neutral-dark font-normal block sm:hidden">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Apr 2018 - Aug 2019 • 1 yr 5 mos
                    </p>
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-dark font-normal hidden sm:block">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Apr 2018 - Aug 2019 • 1 yr 5 mos
                    </p>
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-darkest font-normal !text-neutral-dark">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      <a
                        href="https://portal.tcu.gov.br/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer text-info-medium hover:text-info-light !text-neutral-dark"
                      >
                        Tribunal de Contas da União
                      </a>
                      • Brasília, Distrito Federal, BRA
                    </p>
                  </div>
                </div>
                <div
                  id="rdw-wrapper-6639"
                  className="rdw-editor-wrapper"
                  aria-label="rdw-wrapper"
                >
                  <div className="w-full !h-auto !text-sm rdw-editor-main">
                    <div className="DraftEditor-root">
                      <div className="DraftEditor-editorContainer">
                        <div
                          aria-label="rdw-editor"
                          className="public-DraftEditor-content"
                          contentEditable="false"
                          spellCheck="true"
                          style={{
                            outline: "none",
                            userSelect: "text",
                            whiteSpace: "pre-wrap",
                            overflowWrap: "break-word",
                          }}
                        >
                          <div data-contents="true">
                            <div
                              className=""
                              data-block="true"
                              data-editor="2imcl"
                              data-offset-key="1976l-0-0"
                            >
                              <div
                                data-offset-key="1976l-0-0"
                                className="public-DraftStyleDefault-block public-DraftStyleDefault-ltr"
                              >
                                <span data-offset-key="1976l-0-0">
                                  <span data-text="true">
                                    As an intern, I development database driven
                                    applications using the Oracle APEX platform.
                                    Developed database views, coded with PL/SQL
                                    to directly manipulate data into frontend
                                    pages and tables.
                                  </span>
                                </span>
                              </div>
                            </div>
                            <div
                              className=""
                              data-block="true"
                              data-editor="2imcl"
                              data-offset-key="7cihh-0-0"
                            >
                              <div
                                data-offset-key="7cihh-0-0"
                                className="public-DraftStyleDefault-block public-DraftStyleDefault-ltr"
                              >
                                <span data-offset-key="7cihh-0-0">
                                  <span data-text="true">
                                    Some very specific needs required
                                    manipulation with javascript.
                                  </span>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 ">
                  <div
                    role="listitem"
                    aria-label="JavaScript"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      JavaScript
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Oracle Database"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Oracle Database
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Oracle APEX"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Oracle APEX
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="PL/SQL"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      PL/SQL
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* <div
              aria-label="Work experience at Argus Control - Jun 2012 - Jun 2014"
              className="flex items-start justify-center gap-8"
            >
              <div
                aria-hidden="true"
                className="relative overflow-hidden self-start rounded-md min-h-[48px] min-w-[48px]"
              >
                <div
                  className="blur-md bg-no-repeat bg-center bg-[length:200%] flex items-center justify-center h-12 w-12"
                  //     style="
                  //   background-image: url('https://www.google.com/s2/favicons?domain=alarm.com&amp;sz=16');
                  // "
                ></div>
                <div className="absolute top-0 left-0 flex w-full h-full items-center justify-center">
                  <div className="flex items-center justify-center rounded h-8 w-8 bg-white">
                    <img
                      src="https://www.google.com/s2/favicons?domain=alarm.com&amp;sz=16"
                      className="rounded-sm"
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div className="flex-grow flex flex-col items-stretch justify-start gap-[10px] w-[calc(100%-80px)]">
                <div className="flex-grow flex flex-col gap-1 mb-0">
                  <div className="flex-grow flex flex-row items-center justify-between">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                      <h4 className="font-inter font-medium tracking-[-0.01em] text-sm md:text-base text-neutral-darkest flex">
                        Operations supervisor
                      </h4>
                    </div>
                    <button
                      className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2"
                      type="button"
                    >
                      <svg
                        width="24"
                        height="24"
                        fill="none"
                        viewBox="0 0 24 24"
                        style={{ height: "16px", width: "16px" }}
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                        ></path>
                      </svg>
                      <span className="hidden sm:block">Edit</span>
                    </button>
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-sm md:text-base leading-6 md:leading-6 text-neutral-dark font-normal block sm:hidden">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Jun 2012 - Jun 2014 • 2 yr 1 mos
                    </p>
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-dark font-normal hidden sm:block">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Jun 2012 - Jun 2014 • 2 yr 1 mos
                    </p>
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-darkest font-normal !text-neutral-dark">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      <a
                        href="https://alarm.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer text-info-medium hover:text-info-light !text-neutral-dark"
                      >
                        Argus Control
                      </a>
                      • Brasília, Distrito Federal, BRA
                    </p>
                  </div>
                  <div
                    role="img"
                    aria-label="Time alocation: 50% building, 50% managing 2 people"
                    className="flex flex-col justify-start items-start gap-2 sm:flex-row sm:items-center sm:gap-6 mt-3 hover:cursor-pointer"
                  >
                    <div className="w-fit" data-state="closed">
                      <div className="flex flex-row items-center justify-start gap-2 print:hidden">
                        <span className="font-inter whitespace-pre-wrap text-xs leading-[1.125rem] font-normal text-neutral-dark">
                          Building
                        </span>
                        <div className="flex flex-row justify-start items-center gap-[2px] overflow-hidden w-[100px]">
                          <div
                            className="h-1 rounded-l-full bg-brand-medium"
                            style={{ flexGrow: 0.5 }}
                          ></div>
                          <div
                            className="h-1 rounded-r-full bg-info-medium"
                            style={{ flexGrow: 0.5 }}
                          ></div>
                        </div>
                        <span className="font-inter whitespace-pre-wrap text-xs leading-[1.125rem] font-normal text-neutral-dark">
                          Managing
                        </span>
                      </div>
                      <div className="hidden print:flex flex-row gap-2">
                        <span className="font-inter whitespace-pre-wrap text-xs leading-[1.125rem] font-normal text-neutral-darkest">
                          50% Building
                        </span>
                        <span className="font-inter whitespace-pre-wrap text-xs leading-[1.125rem] font-normal text-neutral-darkest">
                          -{" "}
                        </span>
                        <span className="font-inter whitespace-pre-wrap text-xs leading-[1.125rem] font-normal text-neutral-darkest">
                          Managing 50%
                        </span>
                      </div>
                    </div>
                    <div className="w-fit" data-state="closed">
                      <div className="flex flex-row items-center gap-2 rounded-[100px] bg-neutral-lightest px-2 py-1">
                        <svg
                          fill="none"
                          viewBox="0 0 16 16"
                          className="w-4 h-4 stroke-neutral-medium"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="1.5"
                            d="M14.667 14v-1.333c0-1.243-.85-2.287-2-2.583m-2.333-7.89a2.668 2.668 0 0 1 0 4.945m1 6.861c0-1.242 0-1.864-.203-2.354a2.67 2.67 0 0 0-1.444-1.443C9.197 10 8.576 10 7.334 10h-2c-1.243 0-1.864 0-2.354.203-.654.27-1.173.79-1.444 1.443-.203.49-.203 1.111-.203 2.354M9 4.667a2.667 2.667 0 1 1-5.333 0 2.667 2.667 0 0 1 5.333 0"
                          ></path>
                        </svg>
                        <span className="font-inter whitespace-pre-wrap text-xs leading-[1.125rem] font-normal text-neutral-darkest">
                          2 people
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  id="rdw-wrapper-8509"
                  className="rdw-editor-wrapper"
                  aria-label="rdw-wrapper"
                >
                  <div className="w-full !h-auto !text-sm rdw-editor-main">
                    <div className="DraftEditor-root">
                      <div className="DraftEditor-editorContainer">
                        <div
                          aria-label="rdw-editor"
                          className="public-DraftEditor-content"
                          contentEditable="false"
                          spellCheck="true"
                          style={{
                            outline: "none",
                            userSelect: "text",
                            whiteSpace: "pre-wrap",
                            overflowWrap: "break-word",
                          }}
                        >
                          <div data-contents="true">
                            <div
                              className=""
                              data-block="true"
                              data-editor="efc82"
                              data-offset-key="cod2v-0-0"
                            >
                              <div
                                data-offset-key="cod2v-0-0"
                                className="public-DraftStyleDefault-block public-DraftStyleDefault-ltr"
                              >
                                <span data-offset-key="cod2v-0-0">
                                  <span data-text="true">
                                    Small startup company that brought
                                    Alarm.com's technology to Brazil. I worked
                                    creating technical manuals, managing stocks
                                    and our two technicians supporting them and
                                    the operation when needed. Had some
                                    interactions in english with Alarm.com
                                    staff.
                                  </span>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 ">
                  <div
                    role="listitem"
                    aria-label="customer support"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      customer support
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Stock management"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Stock management
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Technical Documentation"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest mb-0"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Technical Documentation
                    </span>
                  </div>
                </div>
              </div>
            </div> */}
          </ul>
          {/* <div className="hidden">
            <div className="flex flex-col flex-grow justify-center gap-6 items-center rounded-lg border-dashed border py-6 px-8 sm:flex-row sm:justify-between sm:h-60 sm:py-8 sm:px-16 sm:gap-8">
              <div className="flex flex-col gap-2 items-center sm:items-start">
                <h4 id="work-experience-title" className="text-neutral-darkest">
                  Work experiences
                </h4>
                <div className="font-inter whitespace-pre-wrap text-sm leading-6 font-normal text-center sm:text-left">
                  <p className="text-inherit overflow-hidden text-ellipsis">
                    Add your work experiences, main skills, and share the
                    details of what you did in each position.
                  </p>
                </div>
                <div className="mt-2 w-full">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2"
                      type="button"
                    >
                      Import work experiences
                    </button>
                    <button
                      className="flex flex-row items-center justify-center relative rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap stroke-neutral-darkest text-neutral-darkest active:text-neutral-dark active:!shadow-none active:stroke-neutral-dark hover:bg-neutral-lightest hover:stroke-neutral-darkest !hover:stroke-inherit transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 py-1 text-sm gap-2"
                      type="button"
                    >
                      Add manually
                    </button>
                  </div>
                </div>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="150"
                height="150"
                fill="none"
                className="h-[150px] min-w-[150px]"
              >
                <path
                  fill="#fff"
                  d="M83.04 62.35c-7.645-.433-15.305-.264-22.974-.142-.03-4.541.292-23.485.292-24.336 0 0 17.769-.215 17.982-.222 3.365-.108 4.007.684 4.17 3.355.421 6.918.61 14.104.53 21.345zM83.032 62.909a296.27 296.27 0 0 1-.633 16.158c-.417 6.307-.058 7.738-4.966 7.854-1.245.03-7.667.353-17.163.36-.005-6.453-.188-22.796-.2-24.514 7.675-.125 15.34-.29 22.962.142M59.8 37.876c-.002.752-.057 1.51-.081 2.26-.026.817-.222 20.365-.212 22.083-7.523.118-14.98.185-22.508-.424-.058-7.037.125-13.744.54-20.575.15-2.471.634-3.595 3.294-3.595zM59.711 87.284a478.95 478.95 0 0 1-16.334-.325c-1.526-.058-3.052-.02-3.922-.565-.755-.472-1.228-1.371-1.444-2.749-.448-2.862-.95-15.256-1.01-21.29 7.496.605 14.992.544 22.512.424z"
                ></path>
                <path
                  fill="#F8C57E"
                  d="M52.974 47.927c-2.757-1.933-2.54-4.928-.678-6.132.257-.167.239-.605-.09-.681-1.869-.44-3.511-1.555-4.223-3.347-.03-.077-.042-.053-2.129-.08.34 1.23.434 2.615.3 3.876-.57 5.389-5.18 8.865-9.018 8.025a336.747 336.747 0 0 0-.11 4.312c2.418.262 3.675 2.33 4.79 4.302.18.318.753.215.682-.286-.157-1.11.36-2.234 1.169-2.972 1.338-1.22 3.605-1.308 5.155-.153.25.186.707-.104.51-.51-1.242-2.559.678-5.325 3.467-5.647a.377.377 0 0 0 .175-.707"
                ></path>
                <path
                  fill="#F8C57E"
                  d="M45.272 37.68a202.063 202.063 0 0 1-2.92-.051c-1.234-.033-3.019-.28-3.966.721-.976 1.032-.832 2.302-.943 3.966-.115 1.72-.216 4.367-.29 6.7 4.84 1.161 10.01-4.887 8.119-11.335z"
                ></path>
                <path
                  fill="#243647"
                  d="M83.633 55.53c.176 12.664-.678 25.59-.994 28.218-.38 3.158-2.11 3.697-5.192 3.77-7.199.172-16.152.72-34.094.036-1.712-.065-3.178-.006-4.215-.656-1.85-1.16-1.876-4.027-2.022-6.535-.708-12.188-1.169-22.794-.175-39.181.075-1.236.168-2.777 1.433-3.593.95-.615 2.154-.58 3.216-.547.076.003 17.301.254 21.688.187 2.765-.042 14.833-.166 15.04-.172 1.034-.032 2.204-.069 3.183.438 1.435.742 1.539 2.452 1.601 3.475.35 5.748.466 10.014.53 14.56zm-.593 6.821c.079-7.259-.116-14.542-.531-21.345-.077-1.263-.232-2.442-1.279-2.982-1.032-.532-2.36-.367-3.517-.358-1.602.014-17.354.208-17.354.208 0 1.463-.408 6.749-.293 24.335 7.65-.122 15.324-.291 22.974.142m-.008.559c-7.627-.432-15.308-.266-22.961-.142.012 1.718.195 18.06.199 24.515 9.427-.008 16.044-.334 17.163-.36 2.813-.068 4.273-.432 4.614-3.248.203-1.677.864-10.984.986-20.765M59.72 40.136c.024-.752.078-1.51.08-2.261-8.725-.146-17.332-.209-18.226-.236-.973-.03-2.068-.07-2.874.45-1.01.654-1.091 1.968-1.161 3.13a296.19 296.19 0 0 0-.54 20.575c7.53.608 14.988.542 22.509.424-.011-1.718.185-21.266.211-22.083zm-.008 47.147c-.003-3.627-.167-19.964-.198-24.506-7.498.12-15.001.182-22.512-.424.08 7.962.657 19.033 1.01 21.29.537 3.428 2.307 3.196 5.366 3.314 5.551.216 12.407.325 16.334.325z"
                ></path>
                <path
                  fill="#243647"
                  d="M68.007 45.903a12.315 12.315 0 0 1 3.07-1.944c.307-.136.06-.594-.25-.458a12.723 12.723 0 0 0-2.928 1.814 4.806 4.806 0 0 0-2.662-2.075c-.324-.102-.465.4-.144.502a4.326 4.326 0 0 1 2.506 2.101c.081.155.284.167.407.06zM71.85 52.426a8.859 8.859 0 0 0-1.958 1.202 3.427 3.427 0 0 0-1.825-1.388c-.322-.102-.467.4-.144.502.721.23 1.316.73 1.675 1.408.081.152.282.168.408.06a8.45 8.45 0 0 1 2.093-1.325c.311-.14.057-.594-.25-.459zM78.009 47.602a8.884 8.884 0 0 0-1.96 1.202 3.421 3.421 0 0 0-1.824-1.388c-.322-.103-.466.4-.144.502.722.23 1.317.73 1.676 1.408.08.152.28.168.407.059a8.439 8.439 0 0 1 2.094-1.325c.31-.138.058-.594-.25-.457z"
                ></path>
                <path
                  fill="#F8C57E"
                  d="M36.926 53.89c-.033.01-.05 0 0 0"
                ></path>
                <path
                  fill="#FF5076"
                  d="M145.982 101.1c-.655-1.523-2.35-2.172-3.757-1.744.07-.594.096-1.193.079-1.787-.006-.2-.153-.458-.374-.49-2.222-.324-14.429-.25-16.555-.148-.472.022-.63.233-.623.511.051 1.956.107 3.984.688 5.868.67 2.174 2.424 4.02 4.95 4.817l-1.142 3.01c-.092.243.104.578.356.626 2.574.49 5.191.545 7.784.177.251-.036.45-.395.356-.626a14.907 14.907 0 0 1-1.001-3.752 9.797 9.797 0 0 0 3.881-3.553c.475.654.993 1.218 1.798 1.419 2.393.597 4.616-1.876 3.56-4.329zm-3.101 3.386c-.772-.098-1.276-.781-1.708-1.467.381-.787.663-1.622.852-2.478.946-.58 2.317-.307 2.922.748.919 1.607-.448 3.4-2.065 3.196z"
                ></path>
                <path
                  fill="#243647"
                  d="M130.359 108.695c2.064.928 4.566.713 6.403-.633.167-.123.246-.33.137-.522-.093-.165-.356-.258-.522-.137-1.603 1.175-3.807 1.454-5.632.633-.189-.085-.408-.054-.522.137-.098.162-.05.437.137.522zM130.684 85.415c-.649 1.25-1.139 3.623-.254 4.578.468.505 1.105.502 1.305 1.432.164.766-.19 1.544-.494 2.228-.084.19-.053.408.137.522.162.097.439.05.522-.138.326-.734.67-1.506.633-2.329-.033-.751-.358-1.394-.978-1.825-.25-.174-.567-.315-.701-.607-.223-.49-.247-2.06.488-3.477.226-.434-.432-.82-.658-.385zM134.945 87.73c-.343.775-.681 1.584-.517 2.448.215 1.134.97 1.261 1.393 1.553.509.352.623 1.056.572 1.631-.075.858-.522 1.657-.759 2.476-.137.472.599.674.735.202.405-1.397 1.334-3.002.397-4.405-.568-.849-1.231-.653-1.513-1.337-.299-.724.057-1.52.351-2.184.084-.19.054-.408-.138-.522-.161-.096-.438-.05-.522.138z"
                ></path>
                <path
                  fill="#FFBACD"
                  d="M33.964 91.723c.018 4.514-.143 8.926-4.636 9.585-4.169.611-18.231 1.442-22.385-.824-.517-.282-.821-.58-1.103-1.028C3.717 96.08 4.384 86.227 4.515 82.69c.05-1.387.075-2.758.475-4.102.893-3.002 2.636-3.292 5.255-3.443.742-.043 14.353.074 16.137.082 1.884.007 4.126-.127 5.674 1.16.895.744 1.344 1.793 1.523 2.924.179 1.137.38 10.84.386 12.411z"
                ></path>
                <path
                  fill="#fff"
                  d="M29.62 90.623c.015 3.256-.04 6.34-3.26 6.819-.075 0-12.964 1.472-16.162-.75-1.82-1.265-1.598-7.934-1.52-10.14.124-3.53.16-4.295.43-5.206.353-1.191 1.018-2.055 2.243-2.26 2.036-.343 3.766-.128 12.956-.09 1.327.005 2.928-.096 4.007.827 1.302 1.113 1.112 2.953 1.166 4.764.06 2.011.132 4.024.141 6.037z"
                ></path>
                <path
                  fill="#243647"
                  d="M34.521 91.387s-.172-7.288-.213-8.737c-.073-2.515.12-5.118-1.978-6.756-1.638-1.278-3.849-1.217-5.923-1.224-17.182-.062-18.914-.578-20.73 1.449-1.87 2.086-1.664 5.406-1.78 7.897-.174 3.777-.712 14.293 2.222 16.592 1.992 1.56 7.01 1.823 9.557 1.896.007.581.058 1.16.146 1.734-3.06 0-3.024-.051-2.898-.02-.35-.062-.502.476-.147.54.316.056 13.42.032 13.736-.079.339-.117.19-.657-.149-.539-.454.032-1.49.048-1.945.055 0-.175-.082-.539-.14-1.873.88-.055 1.759-.121 2.637-.199 2.456-.216 4.525-.256 6.005-2.191 1.72-2.249 1.62-5.714 1.602-8.546zm-27.975 8.848c-2.985-2.14-2.168-13.842-2.032-17.545.051-1.387.077-2.758.476-4.102.498-1.674 1.45-2.92 3.192-3.226 2.015-.353 14.554-.15 18.199-.136 1.884.008 4.126-.127 5.674 1.16 1.892 1.574 1.632 4.24 1.707 6.747.086 2.862.19 5.724.201 8.589.018 4.513-.142 8.922-4.636 9.585-4.19.616-19.148 1.532-22.782-1.073zm9.812 4.003c.04-.2-.107-.492-.124-1.722 2.628.052 4.89-.017 7.486-.16.012.286.087 1.641.146 1.846-.693.009-6.971.036-7.508.036"
                ></path>
                <path
                  fill="#243647"
                  d="M30.179 90.332c-.13-8.372-.181-8.182-.35-8.945-.334-1.518-1.374-2.575-3.244-2.845-.737-.107-1.483-.101-2.227-.103-11.53-.027-13.452-.538-14.886 1.054-1.374 1.526-1.208 3.787-1.297 5.701-.129 2.776-.278 7.125.471 9.832.487 1.76 1.131 2.43 3.213 2.916 3.793.886 11.612.497 14.785.021.976-.146 1.83-.638 2.42-1.435 1.213-1.634 1.146-4.145 1.115-6.197zM9.18 94.878c-.856-3.042-.48-8.583-.404-10.626.08-2.156.268-4.775 2.575-5.163 2.032-.342 3.773-.129 12.955-.09 1.327.005 2.928-.096 4.007.827.62.53.925 1.268 1.042 2.062.123.828.262 7.798.266 8.739.015 3.38-.03 6.345-3.298 6.822-2.633.384-10.76.924-14.601-.099-1.57-.417-2.103-.909-2.543-2.472z"
                ></path>
                <path
                  fill="#FFBACD"
                  d="M23.866 104.201c-.693.009-6.971.036-7.508.036.04-.2-.107-.499-.124-1.722 2.64.053 4.957-.02 7.486-.16.013.299.087 1.643.146 1.846"
                ></path>
                <path
                  fill="#FF5076"
                  d="M28.008 87.214c.02 1.63.172 3.658.034 5.237-.058.659-.332.523-2.161.584-.238.008-.477.03-.713.035-.778.013-.656-.795-.66-1.59-.008-1.956.06-3.778-.08-5.644-.014-.192.245-.27.322-.267 1.248.026 2.817-.295 3.143.006.203.186.1.337.114 1.64zm-.421-1.32c-.255-.05-2.027.12-2.706.116.13 1.837.06 3.673.07 5.496.007 1.257-.079 1.132.524 1.104.377-.018.34-.002 2.015-.08.123-.006.097.036.113-.124.157-1.55-.115-5.609-.016-6.512zM23.846 87.258c.02 1.64.173 3.658.034 5.238-.056.645-.29.522-2.16.584-.238.007-.476.03-.714.035-.78.014-.655-.807-.66-1.59-.008-1.966.059-3.81-.08-5.645-.014-.191.246-.27.322-.267 1.24.025 2.814-.297 3.144.006.201.185.099.33.114 1.64zm-.43-1.236c.009-.09.02-.081-.033-.089-.311-.04-1.99.125-2.662.122.13 1.878.056 3.826.068 5.496.01 1.265-.078 1.132.525 1.104.072-.004 1.75-.078 2.046-.078.087 0 .067-.004.075-.068.174-1.441-.106-5.654-.02-6.487M13.63 87.258c.019 1.64.172 3.658.033 5.238-.056.645-.29.522-2.16.584-.239.007-.476.03-.714.035-.78.014-.656-.807-.66-1.59-.008-1.966.058-3.81-.08-5.645-.014-.191.246-.27.322-.267 1.24.025 2.813-.297 3.143.006.202.185.1.33.114 1.64zm-.428-1.267c.008-.064.01-.05-.024-.056-.276-.047-1.992.123-2.675.12.13 1.878.056 3.826.068 5.496.01 1.265-.078 1.132.525 1.104.353-.018.509-.01 2.013-.08.12-.005.097.036.114-.12.16-1.54-.116-5.741-.021-6.463zM18.65 90.392c0 .543.801.543.801 0s-.8-.533-.8 0M19.007 87.836c-.533 0-.533.817 0 .817.532 0 .532-.817 0-.817M17.805 92.83c-.046-1.314-.222-6.524-.244-6.843-.02-.304-.208-.475-.54-.467-.795.02-1.589.076-2.383.113-.117.005-.282.114-.284.259-.012.943.02 1.886.1 2.827.01.121.102.224.24.224l2.495.004.13 3.657h-2.413c-.311 0-.312.447 0 .447 2.665 0 2.57.01 2.646-.009.126.01.258-.06.253-.211zm-2.884-4.335a28.87 28.87 0 0 1-.084-2.43c2.246-.107 2.172-.107 2.247-.101.013.075 0 .002.09 2.535z"
                ></path>
                <path
                  fill="#F8C57E"
                  d="M108.707 98.162c0 .499-61.542 0-62.034 0 0 0-.442-34.89.216-37.353 0 0 57.528-.783 61.233 0 0 0 .585 34.233.585 37.353"
                ></path>
                <path
                  fill="#fff"
                  d="m46.327 98.106-16.524 11.235c63.88.689 43.966.353 95.819-.04l-16.5-11.029-62.796-.166z"
                ></path>
                <path
                  fill="#F8C57E"
                  d="M126.201 112.379c-1.106.372-95.562.39-96.723 0-.023-.995.031-1.992.162-2.979l6.423.119c.052.098 89.538-.227 89.559-.242l.417.123c.129.987.183 1.984.162 2.979"
                ></path>
                <path
                  fill="#fff"
                  d="M106.071 98.66c.403-11.89-.265-22.136-.763-33.264-.022-.497-.05-1.012-.255-1.45-.384-.814-54.263-.814-54.646 0-.206.437-.233.953-.256 1.45-.496 11.128-.678 20.923-.275 32.812l56.194.451z"
                ></path>
                <path
                  fill="#243647"
                  d="M126.318 109.4c-.016-.122-.353-.616-.471-.707-.076-.059-14.108-9.07-16.862-10.807-.004-1.547-.583-37.06-.584-37.079-.001-.116-.084-.244-.205-.27-.832-.173-1.724-.163-2.57-.195-5.967-.228-58.662.185-58.738.186a.284.284 0 0 0-.27.205c-.531 2.023-.248 36.736-.246 36.811-.886.645-16.722 11.361-16.824 11.592-.108.039-.172.147-.187.264-.127.99-.181 1.982-.163 2.979.008.444.822.324 1.411.34l95.789-.147a.26.26 0 0 0 .081-.193 20.758 20.758 0 0 0-.162-2.979zm-1.054-.399-13.005.052a190.337 190.337 0 0 1-2.465-2.985c.176 0 9.853.027 10.985.049.896.574 3.883 2.5 4.484 2.884zm-35.815-2.98 9 .019 1.167 3.059-9.602.033c.05-.114.064-.013-.565-3.11zm-28.896-4.58-1.454 3.983-10.565-.002c1.032-1.321 2.062-2.643 3.1-3.959zm-8.478-.538a213.29 213.29 0 0 1 1.948-2.41l7.61.05c-.296.778-.587 1.558-.874 2.339zm6.819 5.08c-.1.27-.888 2.402-1.191 3.193-.03.079 0 .051-12.214.076.889-1.075 1.75-2.173 2.608-3.272zm.594 0 10.38.009-.027 3.202-11.561.032c.41-1.079 1.207-3.243 1.207-3.243zm.205-.56 1.454-3.984 8.757-.013-.032 4.006-10.18-.01zm1.66-4.543c.017-.046.595-1.604.874-2.334l7.701.043-.018 2.278zm-11.2-2.974a371.402 371.402 0 0 1-.114-21.383c.08-3.442.381-11.21.424-11.65.05-.509.14-.651.171-.728 2.096-.44 50.874-.726 54.192 0 .044.13.145.239.19.925.016.25.641 13.463.752 16.95.173 5.451.212 10.575.028 16.01-2.584.046-6.104.028-55.643-.123zm46.53 3.505 1.553 4.068-8.899-.018-.829-4.049h8.175zm-8.289-.558c-.006-.033-.297-1.497-.433-2.199 1.116.002 6.23.006 7.671.004l.838 2.194zm8.884.558 8.033.006 3.314 4.088-9.793-.025zm-.213-.558-.838-2.196c.774-.001 5.297-.02 6.783-.034a216.28 216.28 0 0 1 1.845 2.234zm-17.752.563c.132 1.342.253 2.683.346 4.028l-9.228-.012.032-4.008 8.849-.008zm-8.844-.551.018-2.274 8.545.039.225 2.227zm-.042 5.127 9.27.012c.062.998.106 1.894.13 3.159l-9.426.029zm9.39-5.135-.225-2.224 7.801.021c.141.735.287 1.467.434 2.2l-8.01.004zm8.123.555.828 4.049-8.552-.015a142.33 142.33 0 0 0-.344-4.03zm.942 4.607.621 3.114-9.116.03a71.449 71.449 0 0 0-.132-3.157zm10.165.021 10.035.026c.362.446 1.996 2.442 2.455 2.989l-11.324.041zm20.804-.521c-2.372.031-.007.019-10.508-.012l-3.315-4.089c1.54.002 6.51.005 7.456.023zm-7.283-4.665c-1.084.025-.002.016-6.995.004a524.94 524.94 0 0 0-1.843-2.242c.471-.005 5.088-.129 5.088-.129s1.48.91 3.751 2.366zM46.878 66.44c.007-.878.083-4.427.241-5.355.438-.006 55.615-.27 57.44-.219.992.029 2.255.048 3.287.177.018 1.07.58 36.874.58 36.891-.169.032-1.997.083-2.072.084.385-11.428-.23-20.969-.744-32.181-.024-.52-.037-1.758-.363-2.102-.242-.254-2.144-.314-2.652-.34-.076-.003-41.57-.612-50.9.07-1.682.122-1.735-.093-1.851 2.528-.504 11.328-.622 20.87-.25 31.91l-2.644-.02c-.016-1.323-.082-30.351-.073-31.443zm-.546 31.821c.945.102 4.475.21 6.97.228-.657.796-1.3 1.604-1.94 2.415-.245 0-8.192.025-8.947.042zm-4.75 3.255c.086.033.007-.021 9.34-.051l-3.093 3.957c-.697 0-11.072.002-12.016.022zm-6.598 4.493c.113.037-.258-.024 12.404-.027a234.73 234.73 0 0 1-2.625 3.272c-8.477.011-6.548.026-14.334-.118zm1.157 3.253c-.076-.024-.076-.02 0-.012zm38.517 3.1-43.389-.187c-.483-.01-1.017-.093-1.51-.069-.003-.81.04-1.617.132-2.421 13.751.255 14.374.159 95.893-.066.097.834.143 1.669.139 2.508-.079.004-32.762.235-51.265.235"
                ></path>
                <path
                  fill="#FFBACD"
                  d="M59.25 68.97c4.496-.24 9.47-.287 13.95.141.269 5.134-.203 11.36.066 16.494 0 0-8.787.743-14.062-.079-.27-5.133.203-11.36-.067-16.494l.113-.06z"
                ></path>
                <path
                  fill="#F8C57E"
                  d="M96.624 69.271c.333 7.726-.25 17.095.083 24.822l-.14.092c-5.559.36-11.71.434-17.248-.21-.333-7.727.238-17.183-.095-24.91 2.546-.08 9.788-.68 17.4.206z"
                ></path>
                <path
                  fill="#243647"
                  d="M73.479 69.112c-.009-.162-.123-.265-.28-.28-4.556-.433-9.344-.382-13.95-.14-.109.006-.404.113-.392.34.276 5.346-.203 11.292.066 16.494.009.162.123.264.28.28 4.484.426 9.183.383 13.682.153.286-.015.676-.068.661-.355-.279-5.347.205-11.267-.067-16.493zM59.47 85.272c-.254-5.35.202-10.854-.046-16.029 4.442-.23 9.094-.275 13.506.125.254 5.35-.202 10.853.046 16.028-4.44.23-9.094.275-13.506-.124M96.904 69.272c-.007-.165-.123-.262-.28-.28-5.63-.653-11.61-.574-17.248-.21-.116.007-.428.159-.42.37.334 7.76-.25 17.046.083 24.822.007.164.123.261.28.28 5.404.626 11.31.575 16.778.24.456-.028.473.038.747-.157.236-.168.103-.137.053-3.421-.081-5.505.277-15.354.006-21.644zM79.59 93.724c-.31-7.73.25-16.645-.066-24.392 5.523-.352 11.35-.421 16.831.19.31 7.7-.249 16.665.067 24.392-5.523.352-11.35.421-16.832-.19"
                ></path>
                <path
                  fill="#243647"
                  d="M66.474 71.565c.339-.243.28-.617.072-.83-.288-.296-.978-.217-.958.43.02.664.65.57.886.4zM88.302 72.205c.321-.231.284-.58.102-.797-.204-.243-1.087-.308-1.063.435.02.67.719.536.961.362M70.271 75.65c-2.87-.094-5.742-.112-8.613-.055-.36.008-.361.567 0 .56 2.87-.058 5.743-.04 8.613.055.36.012.36-.548 0-.56M70.147 81.642c-2.87-.094-5.743-.112-8.614-.054-.36.007-.36.566 0 .56 2.871-.06 5.744-.041 8.614.054.36.012.36-.548 0-.56M70.271 78.521c-2.87-.094-5.742-.112-8.613-.054-.36.007-.361.566 0 .56 2.87-.06 5.743-.041 8.613.054.36.012.36-.548 0-.56M92.489 76.025c-2.87-.094-5.743-.112-8.614-.055-.36.008-.36.567 0 .56 2.871-.058 5.743-.04 8.614.055.36.012.359-.548 0-.56M92.364 82.014c-2.87-.095-5.743-.113-8.614-.055-.359.007-.36.566 0 .56 2.871-.06 5.744-.041 8.614.054.36.012.36-.547 0-.56M92.489 78.896c-2.87-.094-5.743-.112-8.614-.054-.36.007-.36.566 0 .56 2.871-.06 5.743-.041 8.614.054.36.012.359-.548 0-.56M92.239 84.76c-2.87-.095-5.743-.113-8.614-.055-.36.007-.36.566 0 .56 2.871-.06 5.743-.041 8.614.054.36.012.359-.547 0-.56M92.114 90.752a162.53 162.53 0 0 0-8.614-.055c-.359.007-.36.566 0 .56a160.84 160.84 0 0 1 8.614.054c.36.012.36-.547 0-.56M92.239 87.63a162.53 162.53 0 0 0-8.614-.054c-.36.007-.36.566 0 .56a160.84 160.84 0 0 1 8.614.054c.36.012.359-.547 0-.56"
                ></path>
                <path
                  fill="#F8C57E"
                  d="M24.857 66.737a8.01 8.01 0 0 1-2.021-1.792c.532-.769.616-1.807.159-2.722-.825-1.655-2.242-.967-2.033.323.12.741.727 1.777 1.16 2.381a2.116 2.116 0 0 1-2.837.067c-.474-.409-.85-1-1.156-1.552.622-1.176 1.372-3.345.733-4.52-.56-1.032-2.046-.855-2.19.981-.076.983.13 2.177.822 3.533-.671 1.242-1.65 1.828-2.126 2.047-.138.064-.17.26-.1.383.08.141.246.162.382.1.905-.414 1.621-1.134 2.153-1.965.229.389.485.764.788 1.096 1.138 1.247 2.826 1.233 3.874.272a8.598 8.598 0 0 0 2.11 1.851c.306.19.588-.292.282-.482zm-7.499-7.436c.175-.416.646-.635.95-.215.614.845-.052 2.789-.492 3.73-.435-.958-.849-2.587-.459-3.515zm4.151 2.83c.238-1.096 1.829.777.97 2.333-.32-.47-1.09-1.781-.97-2.332M121.823 97.072c-1.058-.151-2.021-.745-2.594-1.646.424-.483.829-1.303.974-1.81.528-1.849-1.628-2.589-1.995-1.036a4.15 4.15 0 0 0 .327 2.739c-.301.233-.669.378-1.053.305-.852-.16-2.04-2.293-1.056-5.057.121-.34-.419-.486-.539-.149-.478 1.345-.562 2.883-.001 4.216.262.625.669 1.315 1.366 1.51.544.152 1.115-.017 1.565-.339a4.195 4.195 0 0 0 2.856 1.806c.433.063.447-.496.149-.539zm-3.068-4.373c.05-.197.141-.408.374-.404.539.011.664.624.568 1.043-.106.467-.481 1.193-.747 1.55-.31-.746-.349-1.58-.195-2.189"
                ></path>
                <path
                  fill="#FF5076"
                  d="M109.091 56.259c-.734-.488-1.476-1.023-2.012-1.732 1.005-2.837-.76-3.677-.996-3.173-.487 1.039-.286 2.26.369 3.25-.329.758-.701 1.271-1.496 1.048-.483-.136-.836-.505-1.137-.9.61-1.182.607-2.784-.187-3.843-.598-.797-1.445-.327-1.621.622-.215 1.163.453 2.3 1.144 3.256-.845 1.251-2.21.795-2.356-.032-.062-.354-.601-.204-.539.149.212 1.208 2.118 1.82 3.247.344.222.272.469.522.769.709.713.444 1.635.406 2.188-.265a3.05 3.05 0 0 0 .369-.581c.558.647 1.267 1.16 1.975 1.63.301.2.582-.285.283-.483zm-6.512-3.792c-.217-.974.242-1.542.481-1.37.47.339.912 1.781.385 3.129-.371-.54-.722-1.116-.865-1.76zm3.895-.593c.507.39.398 1.41.223 2.04-.31-.63-.44-1.371-.223-2.04"
                ></path>
              </svg>
            </div>
          </div> */}
        </div>
      </section>
      <section aria-labelledby="education-title" className="mb-4 grow w-full ">
        <div className="flex-wrap mb-4">
          <div className="flex flex-grow items-center h-fit">
            <div className="flex gap-3 items-center w-full">
              <h3
                id="education-title"
                className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest"
              >
                Education
              </h3>
            </div>
            {/* <button
              className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2"
              type="button"
            >
              <svg
                fill="none"
                viewBox="0 0 24 24"
                style={{ height: "16px", width: "16px" }}
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M5 12h14m-7-7v14"
                ></path>
              </svg>
              <span className="hidden sm:block">Add new</span>
            </button> */}
          </div>
        </div>
        <div
          aria-label="Education: Faculdade Projeção - FAPRO DF 2017-01-02 - 2019-07-04"
          className="flex-wrap mb-2"
        >
          <div className="flex gap-8">
            {/* <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-neutral-lightest">
              <div
                aria-hidden="true"
                className="relative overflow-hidden self-start rounded-md min-h-[48px] min-w-[48px]"
              >
                <div className="flex items-center justify-center bg-neutral-lightest rounded h-12 w-12">
                  <svg
                    fill="none"
                    viewBox="0 0 24 24"
                    className="w-6 h-6 stroke-neutral-medium"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="1.5"
                      d="m12 21-.1-.15c-.695-1.042-1.042-1.563-1.5-1.94a4 4 0 0 0-1.378-.737C8.453 18 7.827 18 6.575 18H5.2c-1.12 0-1.68 0-2.108-.218a2 2 0 0 1-.874-.874C2 16.48 2 15.92 2 14.8V6.2c0-1.12 0-1.68.218-2.108a2 2 0 0 1 .874-.874C3.52 3 4.08 3 5.2 3h.4c2.24 0 3.36 0 4.216.436a4 4 0 0 1 1.748 1.748C12 6.04 12 7.16 12 9.4M12 21V9.4M12 21l.1-.15c.695-1.042 1.042-1.563 1.5-1.94a4 4 0 0 1 1.378-.737C15.547 18 16.173 18 17.425 18H18.8c1.12 0 1.68 0 2.108-.218a2 2 0 0 0 .874-.874C22 16.48 22 15.92 22 14.8V6.2c0-1.12 0-1.68-.218-2.108a2 2 0 0 0-.874-.874C20.48 3 19.92 3 18.8 3h-.4c-2.24 0-3.36 0-4.216.436a4 4 0 0 0-1.748 1.748C12 6.04 12 7.16 12 9.4"
                    ></path>
                  </svg>
                </div>
              </div>
            </div> */}
            <div className="flex-grow flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex gap-3 items-start">
                  <span className="font-inter whitespace-pre-wrap font-medium tracking-[-0.01em] text-sm md:text-base leading-6 text-neutral-darkest">
                    Faculdade Projeção - FAPRO DF
                  </span>
                  <div className="py-[2px]"></div>
                  {/* <button
                    className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2 ml-auto"
                    type="button"
                  >
                    <svg
                      width="24"
                      height="24"
                      fill="none"
                      viewBox="0 0 24 24"
                      style={{ height: "16px", width: "16px" }}
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                      ></path>
                    </svg>
                    <span className="hidden sm:block">Edit</span>
                  </button> */}
                </div>
                <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal text-neutral-dark">
                  Associate degree, System Analysis and Development
                </span>
                <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal text-neutral-dark">
                  2017 - 2019
                </span>
              </div>
            </div>
          </div>
        </div>
        <div
          aria-label="Education: University of Brasília 2007-07-02 - 2014-07-31"
          className="flex-wrap sm:mb-10 mb-8 !mb-0"
        >
          <div className="flex gap-8">
            {/* <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-neutral-lightest">
              <div
                aria-hidden="true"
                className="relative overflow-hidden self-start rounded-md min-h-[48px] min-w-[48px]"
              >
                <div
                  className="blur-md bg-no-repeat bg-center bg-[length:200%] flex items-center justify-center h-12 w-12"
                  //     style="
                  //   background-image: url('https://www.google.com/s2/favicons?domain=https://www.unb.br/&amp;sz=16');
                  // "
                ></div>
                <div className="absolute top-0 left-0 flex w-full h-full items-center justify-center">
                  <div className="flex items-center justify-center rounded h-8 w-8 bg-white">
                    <img
                      src="https://www.google.com/s2/favicons?domain=https://www.unb.br/&amp;sz=16"
                      className="rounded-sm"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div> */}
            <div className="flex-grow flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex gap-3 items-start">
                  <span className="font-inter whitespace-pre-wrap font-medium tracking-[-0.01em] text-sm md:text-base leading-6 text-neutral-darkest">
                    University of Brasília
                  </span>
                  <div className="py-[2px]"></div>
                  {/* <button
                    className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2 ml-auto"
                    type="button"
                  >
                    <svg
                      width="24"
                      height="24"
                      fill="none"
                      viewBox="0 0 24 24"
                      style={{ height: "16px", width: "16px" }}
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                      ></path>
                    </svg>
                    <span className="hidden sm:block">Edit</span>
                  </button> */}
                </div>
                <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal text-neutral-dark">
                  Bachelor's Degree, Automation and Control Engineering
                </span>
                <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal text-neutral-dark">
                  2007 - 2014
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="certifications-title"
        className="mb-6 sm:mb-16 grow w-full "
      >
        <div className="flex-wrap mb-4">
          <div className="flex flex-grow items-center h-fit">
            <div className="flex gap-3 items-center w-full">
              <h3
                id="certifications-title"
                className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest font-medium"
              >
                Certifications
              </h3>
            </div>
            {/* <button
              className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2"
              type="button"
            >
              <svg
                fill="none"
                viewBox="0 0 24 24"
                style={{ height: "16px", width: "16px" }}
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M5 12h14m-7-7v14"
                ></path>
              </svg>
              <span className="hidden sm:block">Add new</span>
            </button> */}
          </div>
        </div>
        <div className="flex-wrap sm:mb-10 mb-8">
          <div
            aria-label="Certification: GoStack Bootcamp"
            className="flex-wrap sm:mb-10 mb-8"
          >
            <div className="flex gap-4">
              {/* <div>
                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-neutral-lightest">
                  <div
                    aria-hidden="true"
                    className="relative overflow-hidden self-start rounded-md min-h-[48px] min-w-[48px]"
                  >
                    <div
                      className="blur-md bg-no-repeat bg-center bg-[length:200%] flex items-center justify-center h-12 w-12"
                      //     style="
                      //   background-image: url('https://www.google.com/s2/favicons?domain=https://www.rocketseat.com.br/&amp;sz=16');
                      // "
                    ></div>
                    <div className="absolute top-0 left-0 flex w-full h-full items-center justify-center">
                      <div className="flex items-center justify-center rounded h-8 w-8 bg-white">
                        <img
                          src="https://www.google.com/s2/favicons?domain=https://www.rocketseat.com.br/&amp;sz=16"
                          className="rounded-sm"
                          alt=""
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}
              <div className="flex flex-col gap-4 flex-grow">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-start gap-1">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-inter font-medium tracking-[-0.01em] text-sm md:text-base text-neutral-darkest sm:text-base">
                        GoStack Bootcamp
                      </h4>
                      <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-darkest font-normal text-neutral-dark">
                        <p className="text-inherit overflow-hidden text-ellipsis">
                          Rocketseat
                        </p>
                      </div>
                    </div>
                    {/* <button
                      className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2"
                      type="button"
                    >
                      <svg
                        width="24"
                        height="24"
                        fill="none"
                        viewBox="0 0 24 24"
                        style={{ height: "16px", width: "16px" }}
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                        ></path>
                      </svg>
                      <span className="hidden sm:block">Edit</span>
                    </button> */}
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-darkest font-normal">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Issued Sep 2020 • No Expiration Date
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 ">
                  <div
                    role="listitem"
                    aria-label="React.js"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      React.js
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="TypeScript"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      TypeScript
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Styled Component"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Styled Component
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Node.js"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Node.js
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Express.js"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Express.js
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="PostgreSQL"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      PostgreSQL
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="React Native"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      React Native
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="TSyringe"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      TSyringe
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            aria-label="Certification: ReactJS"
            className="flex-wrap sm:mb-10 mb-8"
          >
            <div className="flex gap-4">
              {/* <div>
                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-neutral-lightest">
                  <div
                    aria-hidden="true"
                    className="relative overflow-hidden self-start rounded-md min-h-[48px] min-w-[48px]"
                  >
                    <div
                      className="blur-md bg-no-repeat bg-center bg-[length:200%] flex items-center justify-center h-12 w-12"
                      //     style="
                      //   background-image: url('https://www.google.com/s2/favicons?domain=https://www.rocketseat.com.br/&amp;sz=16');
                      // "
                    ></div>
                    <div className="absolute top-0 left-0 flex w-full h-full items-center justify-center">
                      <div className="flex items-center justify-center rounded h-8 w-8 bg-white">
                        <img
                          src="https://www.google.com/s2/favicons?domain=https://www.rocketseat.com.br/&amp;sz=16"
                          className="rounded-sm"
                          alt=""
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}
              <div className="flex flex-col gap-4 flex-grow">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-start gap-1">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-inter font-medium tracking-[-0.01em] text-sm md:text-base text-neutral-darkest sm:text-base">
                        ReactJS
                      </h4>
                      <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-darkest font-normal text-neutral-dark">
                        <p className="text-inherit overflow-hidden text-ellipsis">
                          Rocketseat
                        </p>
                      </div>
                    </div>
                    {/* <button
                      className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2"
                      type="button"
                    >
                      <svg
                        width="24"
                        height="24"
                        fill="none"
                        viewBox="0 0 24 24"
                        style={{ height: "16px", width: "16px" }}
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                        ></path>
                      </svg>
                      <span className="hidden sm:block">Edit</span>
                    </button> */}
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-darkest font-normal">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Issued Feb 2024 • No Expiration Date
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 ">
                  <div
                    role="listitem"
                    aria-label="Next.js"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Next.js
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="React.js"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      React.js
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="TypeScript"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      TypeScript
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Tailwind CSS (Framework)"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Tailwind CSS (Framework)
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Styled Component"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Styled Component
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Jest"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Jest
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Vite"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Vite
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Shadcn UI"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Shadcn UI
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            aria-label="Certification: NestJS"
            className="flex-wrap sm:mb-10 mb-8 !mb-0"
          >
            <div className="flex gap-4">
              {/* <div>
                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-neutral-lightest">
                  <div
                    aria-hidden="true"
                    className="relative overflow-hidden self-start rounded-md min-h-[48px] min-w-[48px]"
                  >
                    <div
                      className="blur-md bg-no-repeat bg-center bg-[length:200%] flex items-center justify-center h-12 w-12"
                      //     style="
                      //   background-image: url('https://www.google.com/s2/favicons?domain=https://www.rocketseat.com.br/&amp;sz=16');
                      // "
                    ></div>
                    <div className="absolute top-0 left-0 flex w-full h-full items-center justify-center">
                      <div className="flex items-center justify-center rounded h-8 w-8 bg-white">
                        <img
                          src="https://www.google.com/s2/favicons?domain=https://www.rocketseat.com.br/&amp;sz=16"
                          className="rounded-sm"
                          alt=""
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}
              <div className="flex flex-col gap-4 flex-grow">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-start gap-1">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-inter font-medium tracking-[-0.01em] text-sm md:text-base text-neutral-darkest sm:text-base">
                        NestJS
                      </h4>
                      <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-darkest font-normal text-neutral-dark">
                        <p className="text-inherit overflow-hidden text-ellipsis">
                          Rocketseat
                        </p>
                      </div>
                    </div>
                    {/* <button
                      className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2"
                      type="button"
                    >
                      <svg
                        width="24"
                        height="24"
                        fill="none"
                        viewBox="0 0 24 24"
                        style={{ height: "16px", width: "16px" }}
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                        ></path>
                      </svg>
                      <span className="hidden sm:block">Edit</span>
                    </button> */}
                  </div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-xs md:text-sm leading-5 md:leading-6 text-neutral-darkest font-normal">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Issued Aug 2024 • No Expiration Date
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 ">
                  <div
                    role="listitem"
                    aria-label="Node.js"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Node.js
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="PostgreSQL"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      PostgreSQL
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Nest.js"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Nest.js
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Prisma"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Prisma
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Redis"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Redis
                    </span>
                  </div>
                  <div
                    role="listitem"
                    aria-label="Domain-Driven Design (DDD)"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Domain-Driven Design (DDD)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="job-preferences-title"
        className="mb-6 sm:mb-16 grow w-full"
      >
        {/* <div className="flex-wrap sm:mb-10 mb-8">
          <div className="flex flex-grow items-center h-fit">
            <div className="flex gap-3 items-center w-full">
              <h3
                id="job-preferences-title"
                className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest font-medium"
              >
                Job preferences
              </h3>
            </div>
            <button
              className="flex flex-row items-center justify-center relative border border-neutral-light rounded-lg font-normal tracking-tight print:hidden whitespace-nowrap text-neutral-darkest stroke-neutral-darkest bg-neutral-day active:bg-neutral-lightest active:!shadow-none hover:border-neutral-medium transition duration-150 focus:shadow-[0_0_0_4px_#99AEFF] h-8 px-3 text-sm gap-2"
              type="button"
            >
              <svg
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
                style={{ height: "16px", width: "16px" }}
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M20.492 3.509a3.033 3.033 0 0 0-4.309.029L4.1 15.62l-1.475 5.754L8.379 19.9 20.462 7.817a3.03 3.03 0 0 0 .03-4.307m-5.159 1.823 3.333 3.333"
                ></path>
              </svg>
              <span className="hidden sm:block">Edit</span>
            </button>
          </div>
        </div> */}
        {/* <div className="flex-wrap sm:mb-10 mb-8">
          <div className="flex flex-col items-start gap-10">
            <div
              aria-labelledby="availability-status"
              className="flex flex-col shrink-0 gap-2"
            >
              <span
                id="availability-status"
                className="font-inter whitespace-pre-wrap font-normal text-neutral-dark text-xs sm:text-sm"
              >
                Availability status
              </span>
              <h3 className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest block sm:hidden text-neutral-medium">
                <div className="flex gap-2 items-center shrink-0 print:hidden bg-success-lighter px-3 py-2 rounded w-fit h-8">
                  <div className="w-3 h-3 rounded-full bg-success-dark"></div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-[10px] md:text-xs leading-4 md:leading-5 text-neutral-darkest font-normal text-success-dark">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Actively looking
                    </p>
                  </div>
                </div>
              </h3>
              <h3 className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest hidden sm:block text-neutral-medium">
                <div className="flex gap-2 items-center shrink-0 print:hidden bg-success-lighter px-3 py-2 rounded w-fit h-8">
                  <div className="w-3 h-3 rounded-full bg-success-dark"></div>
                  <div className="font-inter tracking-[-0.02em] whitespace-pre-wrap text-[10px] md:text-xs leading-4 md:leading-5 text-neutral-darkest font-normal text-success-dark">
                    <p className="text-inherit overflow-hidden text-ellipsis">
                      Actively looking
                    </p>
                  </div>
                </div>
              </h3>
            </div>
            <div
              aria-labelledby="ready-to-start"
              className="flex flex-col shrink-0 gap-2"
            >
              <span
                id="ready-to-start"
                className="font-inter whitespace-pre-wrap font-normal text-neutral-dark text-xs sm:text-sm"
              >
                Ready to start
              </span>
              <h3 className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest block sm:hidden text-neutral-medium">
                <div className="flex flex-wrap gap-2 ">
                  <div
                    role="listitem"
                    aria-label="1 week"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      1 week
                    </span>
                  </div>
                </div>
              </h3>
              <h3 className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest hidden sm:block text-neutral-medium">
                <div className="flex flex-wrap gap-2 ">
                  <div
                    role="listitem"
                    aria-label="1 week"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      1 week
                    </span>
                  </div>
                </div>
              </h3>
            </div>
            <div
              aria-labelledby="open-to"
              className="flex flex-col shrink-0 gap-2"
            >
              <span
                id="open-to"
                className="font-inter whitespace-pre-wrap font-normal text-neutral-dark text-xs sm:text-sm"
              >
                Open to
              </span>
              <h3 className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest block sm:hidden text-neutral-medium">
                <div className="flex flex-wrap gap-2 ">
                  <div
                    role="listitem"
                    aria-label="Full-time"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Full-time
                    </span>
                  </div>
                </div>
              </h3>
              <h3 className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest hidden sm:block text-neutral-medium">
                <div className="flex flex-wrap gap-2 ">
                  <div
                    role="listitem"
                    aria-label="Full-time"
                    className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                  >
                    <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                      Full-time
                    </span>
                  </div>
                </div>
              </h3>
            </div>
            <div className="flex flex-col md:flex-row items-start justify-start gap-10">
              <div
                aria-labelledby="open-to-work"
                className="flex flex-col shrink-0 gap-2"
              >
                <span
                  id="open-to-work"
                  className="font-inter whitespace-pre-wrap font-normal text-neutral-dark text-xs sm:text-sm"
                >
                  Open to work
                </span>
                <h3 className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest block sm:hidden text-neutral-medium">
                  <div className="flex flex-wrap gap-2 ">
                    <div
                      role="listitem"
                      aria-label="1-10"
                      className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                    >
                      <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                        1-10
                      </span>
                    </div>
                    <div
                      role="listitem"
                      aria-label="11-50"
                      className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                    >
                      <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                        11-50
                      </span>
                    </div>
                    <div
                      role="listitem"
                      aria-label="51-250"
                      className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                    >
                      <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                        51-250
                      </span>
                    </div>
                    <div
                      role="listitem"
                      aria-label="251-500"
                      className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                    >
                      <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                        251-500
                      </span>
                    </div>
                    <div
                      role="listitem"
                      aria-label="501-1000"
                      className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                    >
                      <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                        501-1000
                      </span>
                    </div>
                    <div
                      role="listitem"
                      aria-label="1001+"
                      className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                    >
                      <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                        1001+
                      </span>
                    </div>
                  </div>
                </h3>
                <h3 className="font-inter font-medium tracking-[-0.02em] text-base md:text-xl text-neutral-darkest hidden sm:block text-neutral-medium">
                  <div className="flex flex-wrap gap-2 ">
                    <div
                      role="listitem"
                      aria-label="1-10"
                      className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                    >
                      <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                        1-10
                      </span>
                    </div>
                    <div
                      role="listitem"
                      aria-label="11-50"
                      className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                    >
                      <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                        11-50
                      </span>
                    </div>
                    <div
                      role="listitem"
                      aria-label="51-250"
                      className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                    >
                      <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                        51-250
                      </span>
                    </div>
                    <div
                      role="listitem"
                      aria-label="251-500"
                      className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                    >
                      <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                        251-500
                      </span>
                    </div>
                    <div
                      role="listitem"
                      aria-label="501-1000"
                      className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                    >
                      <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                        501-1000
                      </span>
                    </div>
                    <div
                      role="listitem"
                      aria-label="1001+"
                      className="flex justify-between items-center rounded-[34px] py-1 px-3 gap-1 bg-neutral-lightest"
                    >
                      <span className="font-inter whitespace-pre-wrap text-sm leading-5 font-normal">
                        1001+
                      </span>
                    </div>
                  </div>
                </h3>
              </div>
            </div>
          </div>
        </div> */}
      </section>
    </div>
  );
}

export default App;
