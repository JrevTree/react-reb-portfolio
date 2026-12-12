import { Images, FundlineAssets, MobileESSAssets, EnstackAssets, KonsultaMDAssets, GlobeOneAssets, FanhubAssets, HomeCreditAssets } from "../../assets/Assets";
import React, { useState } from "react";
import Slider from "react-slick";
import Lightbox from "../Lightbox";

interface MediaProps {
    title?: string,
    type: string,
    src: string,
}

interface ProjectProps {
    title?: string;
    listImages?: MediaProps[],
    place?: string,
    description?: string,
    techStack?: string[]
}

const listProjects: ProjectProps[] = [
     {
        title: "HOME CREDIT",
        techStack: ["FLUTTER"],
        description: "A consumer finance platform offering installment payment and lending services.",
        listImages: [
            { type: "image", src: HomeCreditAssets.HomeCreditImg1 },
            { type: "image", src: HomeCreditAssets.HomeCreditImg2 },
            { type: "image", src: HomeCreditAssets.HomeCreditImg3 },
            { type: "image", src: HomeCreditAssets.HomeCreditImg4 },
            { type: "image", src: HomeCreditAssets.HomeCreditImg5 },
        ]
    },
    {
        title: "KONSULTA MD",
        techStack: ["IOS SWIFT", "FIREBASE"],
        description: "KonsultaMD is a telehealth platform that provides 24/7 access to licensed doctors via chat, voice, or video call.",
        listImages: [
            {
                type: "image",
                src: KonsultaMDAssets.KonsultaMDLogo
            },
            {
                type: "image",
                src: KonsultaMDAssets.KonsultaMD1
            },
            {
                type: "image",
                src: KonsultaMDAssets.KonsultaMD2
            }
        ]
    },
    {
        title: "ENSTACK",
        techStack: ["ANGULAR", "REACT", "FLUTTER"],
        description: "Enstack is an all-in-one digital business platform that helps SMEs manage orders, payments, inventory, and logistics.",
        listImages: [
            {
                type: "image",
                src: EnstackAssets.EnstackLogo
            },
            {
                type: "image",
                src: EnstackAssets.Enstack1
            },
            {
                type: "image",
                src: EnstackAssets.Enstack2
            }
        ]
    },
    {
        title: "GLOBE ONE",
        techStack: ["IOS SWIFT", "FIREBASE"],
        description: "GlobeOne is Globe Telecom's digital companion app that allows customers to manage their Globe and TM accounts, including prepaid, postpaid, and broadband, in one place.",
        listImages: [
            {
                type: "image",
                src: GlobeOneAssets.GlobeOneLogo
            },
            {
                type: "image",
                src: GlobeOneAssets.GlobeOne1
            }

        ]
    },
    {
        title: "FUNDLINE",
        techStack: ["FLUTTER", "FIREBASE", "ASP.NET"],
        description: "Loaning mobile application for Fundline Corporation.",
        listImages: [
            {
                type: "image",
                src: FundlineAssets.FundlineLogin
            },
            {
                type: "image",
                src: FundlineAssets.FundlineMain
            },
            {
                type: "image",
                src: FundlineAssets.FundlineZoloz
            },
            {
                type: "image",
                src: FundlineAssets.FundlineGif
            }
        ]
    },
    {
        title: "MOBILE ESS",
        techStack: ["FLUTTER", "FIREBASE", "ASP.NET", "GOOGLE MAPS & API"],
        description: "Employee Self Service, manages employees time logs, leave requests, and employee files",
        listImages: [
            {
                type: "image",
                src: MobileESSAssets.MobileESSSideBar
            },
            {
                type: "image",
                src: MobileESSAssets.MobileESSRequest
            },
            {
                type: "image",
                src: MobileESSAssets.MobileESSFilter
            }
        ]
    },
    {
        title: "FANHUB",
        techStack: ["FLUTTER", "FIREBASE", "REACT JS"],
        description: "Ultimate fan destination.",
        listImages: [
            {
                type: "image",
                src: FanhubAssets.Fanhub1
            },
            {
                type: "image",
                src: FanhubAssets.Fanhub3
            },
            {
                type: "image",
                src: FanhubAssets.Fanhub4
            },
            {
                type: "image",
                src: FanhubAssets.Fanhub5
            }
        ]
    },
    {
        title: "MYFLO",
        techStack: ["FLUTTER", "FIREBASE", "GOOGLE MAPS & API", ".NET"],
        description: "A mobile app for managing and tracking employee activities.",
    }
]

const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
};

const ProjectCard: React.FC<ProjectProps> = ({
    title,
    listImages,
    place,
    description,
    techStack = [],
}) => {
    const [lightboxAt, setLightboxAt] = useState<number | null>(null);

    // Only images expand; videos keep their own controls.
    const imageList = (listImages ?? []).filter(m => m.type === 'image');
    const openLightbox = (src: string) => {
        const i = imageList.findIndex(m => m.src === src);
        if (i >= 0) setLightboxAt(i);
    };

    return <>
        <div className="flex flex-col px-5 py-6 md:px-8 md:py-8 border rounded-lg shadow-md border-gray-300 bg-white items-start space-y-2 md:h-[590px]">
            <div className="items-start flex flex-col">
                <div className="flex flex-row items-left">
                    <div className="flex flex-col items-start basis-[85%]">
                        <div className="text-[18px] font-semibold">{title}</div>
                        <div className="text-[12px] text-left line-clamp-2 text-ellipsis overflow-hidden ">{
                            description != null ? description : "DESCRIPTION"
                        }</div>
                    </div>
                </div>
                <div className="flex flex-row items-center">
                    <div className="text-[16px] font-semibold text-yellow-800">{place}</div>
                    {/* {place == "CHAMPION" && <img src={Images.Confetti} className="h-7" />} */}
                </div>
            </div>
            {
                listImages == null &&
                <img src={Images.Spongebob2} alt={title} className="h-100 mb-2 self-center w-full" />
            }
            <div className="w-full max-w-3xl ">
                <Slider {...settings} autoplay={lightboxAt === null}>
                    {listImages?.map((item, index) => (
                        <div key={index} className="flex justify-center items-center">
                            {
                                item.type == 'image' &&
                                <img
                                    src={item.src}
                                    alt={`Slide ${index}`}
                                    className="w-auto h-64 md:h-100 object-contain mx-auto cursor-zoom-in"
                                    onClick={() => openLightbox(item.src)}
                                />
                            }
                            {
                                item.type == 'video' &&
                                <video
                                    controls
                                    className="w-full h-64 md:h-100 rounded-lg"
                                >
                                    <source src={item.src} type="video/mp4" />
                                    Your browser does not support the video tag.
                                </video>
                            }

                        </div>
                    ))}
                </Slider>
            </div>
            {lightboxAt !== null && (
                <Lightbox
                    images={imageList.map(m => ({ src: m.src, caption: m.title ?? title }))}
                    startIndex={lightboxAt}
                    onClose={() => setLightboxAt(null)}
                />
            )}
            {techStack.length != 0 && <div className="text-[12px] flex flex-col items-start">
                <div className="text-blue-500 font-bold text-[14px]">Tech Stack</div>
                <div className="flex flex-wrap">
                    <div className="font-bold text-[14px]">{techStack.join(", ")}</div>
                </div>
            </div>}

        </div>
    </>
}


const Projects: React.FC = () => {
    return <>
        <div className="flex flex-col space-y-2">
            <div className="flex items-center gap-3">
                <div className="w-1 h-7 bg-orange-400 rounded-full" />
                <div className="font-bold text-[24px]">PROJECTS</div>
            </div>
            <div className="font-bold text-yellow-800 "></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                {listProjects.map((item, index) => (
                    <ProjectCard key={index} title={item.title} place={item.place} description={item.description} techStack={item.techStack}
                        listImages={item.listImages} />
                ))}
            </div>
        </div>
    </>
}

export default Projects;