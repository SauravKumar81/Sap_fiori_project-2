sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], (Controller,MessageToast,MessageBox) => {
    "use strict";

    return Controller.extend("project1.controller.z_sauav_project1", {
        onInit:function() {
            console.log("view log")
        },
          onSubmit: function () {
            var sName = this.byId("nameInput").getValue();

            if (!sName) {
                MessageToast.show("Please enter your name");
                return;
            }

            // Collect Subjects
            var aSubjects = [];
            if (this.byId("sap").getSelected()) aSubjects.push("SAP");
            if (this.byId("aptitude").getSelected()) aSubjects.push("Aptitude");
            if (this.byId("dsa").getSelected()) aSubjects.push("DSA");
            if (this.byId("db").getSelected()) aSubjects.push("DB");

            var sSubjects = aSubjects.length ? aSubjects.join(", ") : "None";

            // Collect Gender
            var oGenderGroup = this.byId("genderGroup");
            var iIndex = oGenderGroup.getSelectedIndex();
            var sGender = iIndex !== -1
                ? oGenderGroup.getButtons()[iIndex].getText()
                :

            // Toast (Quick)
            MessageToast.show("Welcome " + sName + 
                 "\nGender: " + sGender +
                "\nSubjects: " + sSubjects,
            );

            // Popup (Detailed)
            MessageBox.information(
                "Name: " + sName +
                "\nGender: " + sGender +
                "\nSubjects: " + sSubjects,
                {
                    title: "Submitted Details"
                }
            );
        } 
    });
});