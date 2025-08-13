import React, { useEffect, useState } from 'react';
import SectionHeader from '../../components/SectionHeader';
import InstructorCard from './InstructorCard';
import SectionTitle from '../../components/SectionTitle';
import useInstructors from '../../hooks/useInstructors';


const Instructors = () => {

    const [instructors, loading] = useInstructors();

    
    return (
        <div>
            <SectionTitle heading={"All Respectfull Instructor Of Foreign Language Camp"}></SectionTitle>
            <div className="grid gap-8 grid-col-1 mx-auto md:grid-cols-3">
                {
                    instructors.map(singleInstructor => (
                        <InstructorCard key={singleInstructor._id}

                            singleInstructor={singleInstructor}

                        ></InstructorCard>

                    ))
                }
            </div>
        </div>
    );
};

export default Instructors;