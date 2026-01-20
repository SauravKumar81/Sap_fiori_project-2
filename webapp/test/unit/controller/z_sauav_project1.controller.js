/*global QUnit*/

sap.ui.define([
	"project1/controller/z_sauav_project1.controller"
], function (Controller) {
	"use strict";

	QUnit.module("z_sauav_project1 Controller");

	QUnit.test("I should test the z_sauav_project1 controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
