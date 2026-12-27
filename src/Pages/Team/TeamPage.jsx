
import React from 'react'
import { executiveMembers, advisoryBoard, ex_executiveMembers_2021, ex_executiveMembers_2022, ex_executiveMembers_2023, ex_executiveMembers_2024, ex_executiveMembers_2025, ex_executiveMembers_2026 } from './MembersList'
import './TeamPage.styles.css'
import Card from './Card'
import {
   Accordion,
   AccordionItem,
   AccordionItemButton,
   AccordionItemHeading,
   AccordionItemPanel,
} from "react-accessible-accordion";
import "./accordionStyles.css"

const TeamPage = () => {
   return (
      <div id='team-page' >
         <div className="container">

            <h2 className="title center-align bold">Advisory Board</h2>
            <div className="team-members-grid" id="web-team-list">
               {advisoryBoard.map(({ id, ...otherProps }) => (
                  <Card key={id + 50} {...otherProps} />
               ))}
            </div>

            <div className="nodal-officer-box">
               <h2 className="title center-align bold">Nodal Officer</h2>
               <div className="text-center">
                  <img className="officer-img" src={require("../../Assets/team/Dr.Murali.jpeg")} alt="member" />
               </div>
               <div className="black-text officer-content">
                  <h3>Dr. Murali Mohanan</h3>
                  <h4 className="text-center">Dept of Computer Science and Engineering</h4>
               </div>
            </div>
            {/* <div className="black-text message text-center">
               <p >
                  "Students in MEC always have had a knack for hacking problems and are passionate learners.
                  At IEDC MEC we provide a platform for our extremely talented engineering minds to collaborate and learn with the faculty,
                  students, our esteemed alumni and industry experts to stimulate themselves in this amazing environment
                  and go beyond classroom based learning to focus more on problem based learning and come with innovative ideas
                  and solutions to create a macroscopic impact in the society.
                  Come join IEDC and let's find joy in working together to come up with innovative solutions and daring to dream."
               </p>
            </div> */}

            <h2 className="title center-align bold">Executive Committee</h2>
            <div className="team-members-grid">

               {executiveMembers.map(({ id, ...otherProps }) => (
                  <Card key={id}  {...otherProps} />
               ))}

            </div>
            <br />

            <h2 className="title center-align bold">Ex-Executive Committee</h2>
            <div className="faq-text">


               <Accordion preExpanded={[1, 2, 3]} allowMultipleExpanded>
                  <AccordionItem>
                     <AccordionItemHeading>
                        <AccordionItemButton>
                           2025-26
                        </AccordionItemButton>
                     </AccordionItemHeading>
                     <AccordionItemPanel>
                        <div className="team-members-grid">
                           {ex_executiveMembers_2026.map(({ id, ...otherProps }) => (
                              <Card key={id} {...otherProps} />
                           ))}

                        </div>
                        <br />
                     </AccordionItemPanel>
                  </AccordionItem>
                  <AccordionItem>
                     <AccordionItemHeading>
                        <AccordionItemButton>
                           2024-25
                        </AccordionItemButton>
                     </AccordionItemHeading>
                     <AccordionItemPanel>
                        <div className="team-members-grid" >

                           {ex_executiveMembers_2025.map(({ id, ...otherProps }) => (
                              <Card key={id}{...otherProps} />
                           ))}

                        </div>
                        <br />
                     </AccordionItemPanel>
                  </AccordionItem>
                  <AccordionItem>
                     <AccordionItemHeading>
                        <AccordionItemButton>
                           2023-24
                        </AccordionItemButton>
                     </AccordionItemHeading>
                     <AccordionItemPanel>
                        <div className="team-members-grid" >

                           {ex_executiveMembers_2024.map(({ id, ...otherProps }) => (
                              <Card key={id}  {...otherProps} />
                           ))}

                        </div>
                        <br />
                     </AccordionItemPanel>
                  </AccordionItem>
                  <AccordionItem>
                     <AccordionItemHeading>
                        <AccordionItemButton>
                           2022-23
                        </AccordionItemButton>
                     </AccordionItemHeading>
                     <AccordionItemPanel>
                        <div className="team-members-grid" >

                           {ex_executiveMembers_2023.map(({ id, ...otherProps }) => (
                              <Card key={id}  {...otherProps} />
                           ))}

                        </div>
                        <br />
                     </AccordionItemPanel>
                  </AccordionItem>
                  <AccordionItem>
                     <AccordionItemHeading>
                        <AccordionItemButton>
                           2021-22
                        </AccordionItemButton>
                     </AccordionItemHeading>
                     <AccordionItemPanel>
                        <div className="team-members-grid" >

                           {ex_executiveMembers_2022.map(({ id, ...otherProps }) => (
                              <Card key={id}  {...otherProps} />
                           ))}

                        </div>
                        <br />
                     </AccordionItemPanel>
                  </AccordionItem>
                  <AccordionItem>
                     <AccordionItemHeading>
                        <AccordionItemButton>
                           2020-21
                        </AccordionItemButton>
                     </AccordionItemHeading>
                     <AccordionItemPanel>
                        <div className="team-members-grid" >

                           {ex_executiveMembers_2021.map(({ id, ...otherProps }) => (
                              <Card key={id} {...otherProps} />
                           ))}

                        </div>
                        <br />
                     </AccordionItemPanel>
                  </AccordionItem>
               </Accordion>

            </div>



            {/* <h2 className="title center-align bold" style={{ color: "#BF2200" }} >Web Team</h2>
            <div className="row  " id="web-team-list">
               {webTeam.map(({ id, ...otherProps }) => (
                  <Card key={id} spacingId={id + 10} {...otherProps} />
               ))}
            </div> */}

            {/* <h2 className="title center-align bold" style={{ color: "#BF2200" }}  >Core Teams</h2>
            <div className="core-team"  >
               <h3>Design</h3 >
               <h5>Arpith S, Abhiram Anil, Ameen Azeez, Elizabeth, Rosia, Malavika</h5>
            </div>
            <div className="core-team">
               <h3>Social Media</h3>
               <h5>Akshayraj KR, Namith Krishnan, Savion David, Amalraj K, Krishna Gaadha, Nayana Vinod, Lakshmipriya Mohandas</h5>
            </div>
            <div className="core-team">
               <h3>Publicity</h3 >
               <h5>Jisna Jose, Gopika Murali, Devdutt Shenoi, Patrick Prakash, Rose Joseph, John Tharian</h5>
            </div>
            <div className="core-team">
               <h3>Content</h3 >
               <h5>Aswathy S Menon, Abhiram V, Sharath Jacob Jacob, Ethena Mothi, Vishnumaya S Unni</h5>
            </div>
            <div className="core-team">
               <h3>Media</h3 >
               <h5>Karthik Suresh, Adil Rafeek</h5>
            </div>
            <div className="core-team">
               <h3>Marketing</h3>
               <h5>Niranjana, Denil Geo Daise, Neetha Jayan, Razeen Muhammed, Nandakrishnan R</h5>
            </div> */}
         </div >
      </div >
   )
}

export default TeamPage
