import React, { useState } from "react";
import EmployeeOnboardingHeader from "../../components/EmployeeModuleHeaderComponent/EmployeeOnboardingHeader";
import OnBoardingEmployeeNav from "../../components/OnBoardingStatus/OnBoardingEmployeeNav";
import AddSalaryDetails from "../../components/OnBoardingStatus/EmployeeNavOverview/AddSalaryDetails";
import EmployeeChecklist from "../../components/OnBoardingStatus/DOChecklist/EmployeeChecklist";
import Styles from "./EmployeeModuleConatiner.module.css";
import EmployeeProfileContainer from "../EmployeeProfileContainer/EmployeeProfileConytainer";

// --- 1. Accept the 'role' prop from our router (App.js) ---
const EmployeeModuleContainer = ({ role }) => { 
  const [currentView, setCurrentView] = useState('onboarding'); // 'onboarding', 'salary', 'checklist'

  // --- 2. This is the "glue" function (onFinish) ---
  const handleFinishOnboarding = () => {
    if (role === 'DO') {
      // If DO, go to the Salary page
      setCurrentView('salary');
    } else {
      // If CO, skip Salary and go directly to Checklist
      setCurrentView('checklist');
    }
  };

  const handleSalarySubmitComplete = () => {
    setCurrentView('checklist');
  };

  const handleBackToSalary = () => {
    setCurrentView('salary');
  };

  const handleBackToOnboarding = () => {
    setCurrentView('onboarding');
  };

  const checklistOnBack = role === 'DO' ? handleBackToSalary : handleBackToOnboarding;

  if (currentView === 'checklist') {
    return (
      <div className={Styles.widthpp}>
        <div className={Styles.moduleWrapper}>
          <EmployeeOnboardingHeader />
          <div className={Styles.mainContainer}>
            <EmployeeProfileContainer />
            <div className={Styles.navSection}>
              <EmployeeChecklist 
                onBack={checklistOnBack} 
                role={role} 
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'salary' && role === 'DO') {
    return (
      <div className={Styles.widthpp}>
        <div className={Styles.moduleWrapper}>
          <EmployeeOnboardingHeader />
          <div className={Styles.mainContainer}>
            <EmployeeProfileContainer />
            <div className={Styles.navSection}>
              <AddSalaryDetails 
                onBack={handleBackToOnboarding}
                onSubmitComplete={handleSalarySubmitComplete}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default: onboarding
  return (
    <div className={Styles.widthpp}>
      <div className={Styles.moduleWrapper}>
        <EmployeeOnboardingHeader />
        <div className={Styles.mainContainer}>
          <EmployeeProfileContainer />
          <div className={Styles.navSection}>
            {/* --- 3. Pass the "glue" function (onFinish) to the child --- */}
            <OnBoardingEmployeeNav 
              onFinish={handleFinishOnboarding} 
              role={role} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeModuleContainer;
