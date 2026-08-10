var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_BaseMap_1 = new ol.layer.Tile({
            'title': 'Base Map',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.pn'
            })
        });
var format_LGA_2 = new ol.format.GeoJSON();
var features_LGA_2 = format_LGA_2.readFeatures(json_LGA_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LGA_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LGA_2.addFeatures(features_LGA_2);
var lyr_LGA_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LGA_2,
maxResolution:280.0446615226196,
 minResolution:5.600893230452393,

                style: style_LGA_2,
                popuplayertitle: 'LGA',
                interactive: false,
                title: '<img src="styles/legend/LGA_2.png" /> LGA'
            });
var format_Suburbs_3 = new ol.format.GeoJSON();
var features_Suburbs_3 = format_Suburbs_3.readFeatures(json_Suburbs_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Suburbs_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Suburbs_3.addFeatures(features_Suburbs_3);
var lyr_Suburbs_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Suburbs_3,
maxResolution:16.802679691357177,
 minResolution:0.00028004466152261963,

                style: style_Suburbs_3,
                popuplayertitle: 'Suburbs',
                interactive: false,
                title: '<img src="styles/legend/Suburbs_3.png" /> Suburbs'
            });
var format_AffordableHousing_4 = new ol.format.GeoJSON();
var features_AffordableHousing_4 = format_AffordableHousing_4.readFeatures(json_AffordableHousing_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AffordableHousing_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AffordableHousing_4.addFeatures(features_AffordableHousing_4);
var lyr_AffordableHousing_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AffordableHousing_4, 
                style: style_AffordableHousing_4,
                popuplayertitle: 'Affordable Housing',
                interactive: true,
                title: '<img src="styles/legend/AffordableHousing_4.png" /> Affordable Housing'
            });
var format_ApartmentsHighRise_5 = new ol.format.GeoJSON();
var features_ApartmentsHighRise_5 = format_ApartmentsHighRise_5.readFeatures(json_ApartmentsHighRise_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ApartmentsHighRise_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ApartmentsHighRise_5.addFeatures(features_ApartmentsHighRise_5);
var lyr_ApartmentsHighRise_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ApartmentsHighRise_5, 
                style: style_ApartmentsHighRise_5,
                popuplayertitle: 'Apartments (High-Rise)',
                interactive: true,
                title: '<img src="styles/legend/ApartmentsHighRise_5.png" /> Apartments (High-Rise)'
            });
var format_ApartmentsMidRise_6 = new ol.format.GeoJSON();
var features_ApartmentsMidRise_6 = format_ApartmentsMidRise_6.readFeatures(json_ApartmentsMidRise_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ApartmentsMidRise_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ApartmentsMidRise_6.addFeatures(features_ApartmentsMidRise_6);
var lyr_ApartmentsMidRise_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ApartmentsMidRise_6, 
                style: style_ApartmentsMidRise_6,
                popuplayertitle: 'Apartments (Mid-Rise)',
                interactive: true,
                title: '<img src="styles/legend/ApartmentsMidRise_6.png" /> Apartments (Mid-Rise)'
            });
var format_BoutiqueDevelopment_7 = new ol.format.GeoJSON();
var features_BoutiqueDevelopment_7 = format_BoutiqueDevelopment_7.readFeatures(json_BoutiqueDevelopment_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BoutiqueDevelopment_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BoutiqueDevelopment_7.addFeatures(features_BoutiqueDevelopment_7);
var lyr_BoutiqueDevelopment_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BoutiqueDevelopment_7, 
                style: style_BoutiqueDevelopment_7,
                popuplayertitle: 'Boutique Development',
                interactive: true,
                title: '<img src="styles/legend/BoutiqueDevelopment_7.png" /> Boutique Development'
            });
var format_Design_8 = new ol.format.GeoJSON();
var features_Design_8 = format_Design_8.readFeatures(json_Design_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Design_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Design_8.addFeatures(features_Design_8);
var lyr_Design_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Design_8, 
                style: style_Design_8,
                popuplayertitle: 'Design',
                interactive: true,
                title: '<img src="styles/legend/Design_8.png" /> Design'
            });
var format_JudgesAward_9 = new ol.format.GeoJSON();
var features_JudgesAward_9 = format_JudgesAward_9.readFeatures(json_JudgesAward_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JudgesAward_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JudgesAward_9.addFeatures(features_JudgesAward_9);
var lyr_JudgesAward_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JudgesAward_9, 
                style: style_JudgesAward_9,
                popuplayertitle: 'Judges Award',
                interactive: true,
                title: '<img src="styles/legend/JudgesAward_9.png" /> Judges Award'
            });
var format_Marketing_10 = new ol.format.GeoJSON();
var features_Marketing_10 = format_Marketing_10.readFeatures(json_Marketing_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Marketing_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Marketing_10.addFeatures(features_Marketing_10);
var lyr_Marketing_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Marketing_10, 
                style: style_Marketing_10,
                popuplayertitle: 'Marketing',
                interactive: true,
                title: '<img src="styles/legend/Marketing_10.png" /> Marketing'
            });
var format_ProjectoftheYear_11 = new ol.format.GeoJSON();
var features_ProjectoftheYear_11 = format_ProjectoftheYear_11.readFeatures(json_ProjectoftheYear_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ProjectoftheYear_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ProjectoftheYear_11.addFeatures(features_ProjectoftheYear_11);
var lyr_ProjectoftheYear_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ProjectoftheYear_11, 
                style: style_ProjectoftheYear_11,
                popuplayertitle: 'Project of the Year',
                interactive: true,
                title: '<img src="styles/legend/ProjectoftheYear_11.png" /> Project of the Year'
            });
var format_ResidentialMasterplannedCommunity_12 = new ol.format.GeoJSON();
var features_ResidentialMasterplannedCommunity_12 = format_ResidentialMasterplannedCommunity_12.readFeatures(json_ResidentialMasterplannedCommunity_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ResidentialMasterplannedCommunity_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ResidentialMasterplannedCommunity_12.addFeatures(features_ResidentialMasterplannedCommunity_12);
var lyr_ResidentialMasterplannedCommunity_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ResidentialMasterplannedCommunity_12, 
                style: style_ResidentialMasterplannedCommunity_12,
                popuplayertitle: 'Residential Masterplanned Community',
                interactive: true,
                title: '<img src="styles/legend/ResidentialMasterplannedCommunity_12.png" /> Residential Masterplanned Community'
            });
var format_ResidentialSubdivision_13 = new ol.format.GeoJSON();
var features_ResidentialSubdivision_13 = format_ResidentialSubdivision_13.readFeatures(json_ResidentialSubdivision_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ResidentialSubdivision_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ResidentialSubdivision_13.addFeatures(features_ResidentialSubdivision_13);
var lyr_ResidentialSubdivision_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ResidentialSubdivision_13, 
                style: style_ResidentialSubdivision_13,
                popuplayertitle: 'Residential Subdivision',
                interactive: true,
                title: '<img src="styles/legend/ResidentialSubdivision_13.png" /> Residential Subdivision'
            });
var format_SeniorsLiving_14 = new ol.format.GeoJSON();
var features_SeniorsLiving_14 = format_SeniorsLiving_14.readFeatures(json_SeniorsLiving_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SeniorsLiving_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SeniorsLiving_14.addFeatures(features_SeniorsLiving_14);
var lyr_SeniorsLiving_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SeniorsLiving_14, 
                style: style_SeniorsLiving_14,
                popuplayertitle: 'Seniors Living',
                interactive: true,
                title: '<img src="styles/legend/SeniorsLiving_14.png" /> Seniors Living'
            });
var format_SocialCommunityInfrastructure_15 = new ol.format.GeoJSON();
var features_SocialCommunityInfrastructure_15 = format_SocialCommunityInfrastructure_15.readFeatures(json_SocialCommunityInfrastructure_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SocialCommunityInfrastructure_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SocialCommunityInfrastructure_15.addFeatures(features_SocialCommunityInfrastructure_15);
var lyr_SocialCommunityInfrastructure_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SocialCommunityInfrastructure_15, 
                style: style_SocialCommunityInfrastructure_15,
                popuplayertitle: 'Social & Community Infrastructure',
                interactive: true,
                title: '<img src="styles/legend/SocialCommunityInfrastructure_15.png" /> Social & Community Infrastructure'
            });
var format_Sustainability_16 = new ol.format.GeoJSON();
var features_Sustainability_16 = format_Sustainability_16.readFeatures(json_Sustainability_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sustainability_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sustainability_16.addFeatures(features_Sustainability_16);
var lyr_Sustainability_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sustainability_16, 
                style: style_Sustainability_16,
                popuplayertitle: 'Sustainability',
                interactive: true,
                title: '<img src="styles/legend/Sustainability_16.png" /> Sustainability'
            });
var format_UrbanRenewal_17 = new ol.format.GeoJSON();
var features_UrbanRenewal_17 = format_UrbanRenewal_17.readFeatures(json_UrbanRenewal_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UrbanRenewal_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UrbanRenewal_17.addFeatures(features_UrbanRenewal_17);
var lyr_UrbanRenewal_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UrbanRenewal_17, 
                style: style_UrbanRenewal_17,
                popuplayertitle: 'Urban Renewal',
                interactive: true,
                title: '<img src="styles/legend/UrbanRenewal_17.png" /> Urban Renewal'
            });
var group_WinnersCategories = new ol.layer.Group({
                                layers: [lyr_AffordableHousing_4,lyr_ApartmentsHighRise_5,lyr_ApartmentsMidRise_6,lyr_BoutiqueDevelopment_7,lyr_Design_8,lyr_JudgesAward_9,lyr_Marketing_10,lyr_ProjectoftheYear_11,lyr_ResidentialMasterplannedCommunity_12,lyr_ResidentialSubdivision_13,lyr_SeniorsLiving_14,lyr_SocialCommunityInfrastructure_15,lyr_Sustainability_16,lyr_UrbanRenewal_17,],
                                fold: 'open',
                                title: 'Winners Categories'});
var group_GreaterPerth = new ol.layer.Group({
                                layers: [lyr_LGA_2,lyr_Suburbs_3,],
                                fold: 'open',
                                title: 'Greater Perth'});
var group_Map = new ol.layer.Group({
                                layers: [lyr_GoogleSatellite_0,lyr_BaseMap_1,],
                                fold: 'open',
                                title: 'Map'});

lyr_GoogleSatellite_0.setVisible(true);lyr_BaseMap_1.setVisible(true);lyr_LGA_2.setVisible(true);lyr_Suburbs_3.setVisible(true);lyr_AffordableHousing_4.setVisible(true);lyr_ApartmentsHighRise_5.setVisible(true);lyr_ApartmentsMidRise_6.setVisible(true);lyr_BoutiqueDevelopment_7.setVisible(true);lyr_Design_8.setVisible(true);lyr_JudgesAward_9.setVisible(true);lyr_Marketing_10.setVisible(true);lyr_ProjectoftheYear_11.setVisible(true);lyr_ResidentialMasterplannedCommunity_12.setVisible(true);lyr_ResidentialSubdivision_13.setVisible(true);lyr_SeniorsLiving_14.setVisible(true);lyr_SocialCommunityInfrastructure_15.setVisible(true);lyr_Sustainability_16.setVisible(true);lyr_UrbanRenewal_17.setVisible(true);
var layersList = [group_Map,group_GreaterPerth,group_WinnersCategories];
lyr_LGA_2.set('fieldAliases', {'LGA': 'LGA', });
lyr_Suburbs_3.set('fieldAliases', {'Suburb': 'Suburb', });
lyr_AffordableHousing_4.set('fieldAliases', {'fid': 'fid', 'Year': 'Year', 'Category': 'Category', 'Project': 'Project', 'Entrant': 'Entrant', 'Address': 'Address', 'lat': 'lat', 'lon': 'lon', 'Lot Capacity': 'Lot Capacity', 'Townhouses': 'Townhouses', 'Apartments': 'Apartments', 'Social/Affordable Dwellings': 'Social/Affordable Dwellings', 'Project Cost': 'Project Cost', 'Construction Commence': 'Construction Commence', 'Construction Complete': 'Construction Complete', 'Photo': 'Photo', 'Street': 'Street', });
lyr_ApartmentsHighRise_5.set('fieldAliases', {'fid': 'fid', 'Year': 'Year', 'Category': 'Category', 'Project': 'Project', 'Entrant': 'Entrant', 'Address': 'Address', 'lat': 'lat', 'lon': 'lon', 'Lot Capacity': 'Lot Capacity', 'Townhouses': 'Townhouses', 'Apartments': 'Apartments', 'Social/Affordable Dwellings': 'Social/Affordable Dwellings', 'Project Cost': 'Project Cost', 'Construction Commence': 'Construction Commence', 'Construction Complete': 'Construction Complete', 'Photo': 'Photo', 'Street': 'Street', });
lyr_ApartmentsMidRise_6.set('fieldAliases', {'fid': 'fid', 'Year': 'Year', 'Category': 'Category', 'Project': 'Project', 'Entrant': 'Entrant', 'Address': 'Address', 'lat': 'lat', 'lon': 'lon', 'Lot Capacity': 'Lot Capacity', 'Townhouses': 'Townhouses', 'Apartments': 'Apartments', 'Social/Affordable Dwellings': 'Social/Affordable Dwellings', 'Project Cost': 'Project Cost', 'Construction Commence': 'Construction Commence', 'Construction Complete': 'Construction Complete', 'Photo': 'Photo', 'Street': 'Street', });
lyr_BoutiqueDevelopment_7.set('fieldAliases', {'fid': 'fid', 'Year': 'Year', 'Category': 'Category', 'Project': 'Project', 'Entrant': 'Entrant', 'Address': 'Address', 'lat': 'lat', 'lon': 'lon', 'Lot Capacity': 'Lot Capacity', 'Townhouses': 'Townhouses', 'Apartments': 'Apartments', 'Social/Affordable Dwellings': 'Social/Affordable Dwellings', 'Project Cost': 'Project Cost', 'Construction Commence': 'Construction Commence', 'Construction Complete': 'Construction Complete', 'Photo': 'Photo', 'Street': 'Street', });
lyr_Design_8.set('fieldAliases', {'fid': 'fid', 'Year': 'Year', 'Category': 'Category', 'Project': 'Project', 'Entrant': 'Entrant', 'Address': 'Address', 'lat': 'lat', 'lon': 'lon', 'Lot Capacity': 'Lot Capacity', 'Townhouses': 'Townhouses', 'Apartments': 'Apartments', 'Social/Affordable Dwellings': 'Social/Affordable Dwellings', 'Project Cost': 'Project Cost', 'Construction Commence': 'Construction Commence', 'Construction Complete': 'Construction Complete', 'Photo': 'Photo', 'Street': 'Street', });
lyr_JudgesAward_9.set('fieldAliases', {'fid': 'fid', 'Year': 'Year', 'Category': 'Category', 'Project': 'Project', 'Entrant': 'Entrant', 'Address': 'Address', 'lat': 'lat', 'lon': 'lon', 'Lot Capacity': 'Lot Capacity', 'Townhouses': 'Townhouses', 'Apartments': 'Apartments', 'Social/Affordable Dwellings': 'Social/Affordable Dwellings', 'Project Cost': 'Project Cost', 'Construction Commence': 'Construction Commence', 'Construction Complete': 'Construction Complete', 'Photo': 'Photo', 'Street': 'Street', });
lyr_Marketing_10.set('fieldAliases', {'fid': 'fid', 'Year': 'Year', 'Category': 'Category', 'Project': 'Project', 'Entrant': 'Entrant', 'Address': 'Address', 'lat': 'lat', 'lon': 'lon', 'Lot Capacity': 'Lot Capacity', 'Townhouses': 'Townhouses', 'Apartments': 'Apartments', 'Social/Affordable Dwellings': 'Social/Affordable Dwellings', 'Project Cost': 'Project Cost', 'Construction Commence': 'Construction Commence', 'Construction Complete': 'Construction Complete', 'Photo': 'Photo', 'Street': 'Street', });
lyr_ProjectoftheYear_11.set('fieldAliases', {'fid': 'fid', 'Year': 'Year', 'Category': 'Category', 'Project': 'Project', 'Entrant': 'Entrant', 'Address': 'Address', 'lat': 'lat', 'lon': 'lon', 'Lot Capacity': 'Lot Capacity', 'Townhouses': 'Townhouses', 'Apartments': 'Apartments', 'Social/Affordable Dwellings': 'Social/Affordable Dwellings', 'Project Cost': 'Project Cost', 'Construction Commence': 'Construction Commence', 'Construction Complete': 'Construction Complete', 'Photo': 'Photo', 'Street': 'Street', });
lyr_ResidentialMasterplannedCommunity_12.set('fieldAliases', {'fid': 'fid', 'Year': 'Year', 'Category': 'Category', 'Project': 'Project', 'Entrant': 'Entrant', 'Address': 'Address', 'lat': 'lat', 'lon': 'lon', 'Lot Capacity': 'Lot Capacity', 'Townhouses': 'Townhouses', 'Apartments': 'Apartments', 'Social/Affordable Dwellings': 'Social/Affordable Dwellings', 'Project Cost': 'Project Cost', 'Construction Commence': 'Construction Commence', 'Construction Complete': 'Construction Complete', 'Photo': 'Photo', 'Street': 'Street', });
lyr_ResidentialSubdivision_13.set('fieldAliases', {'fid': 'fid', 'Year': 'Year', 'Category': 'Category', 'Project': 'Project', 'Entrant': 'Entrant', 'Address': 'Address', 'lat': 'lat', 'lon': 'lon', 'Lot Capacity': 'Lot Capacity', 'Townhouses': 'Townhouses', 'Apartments': 'Apartments', 'Social/Affordable Dwellings': 'Social/Affordable Dwellings', 'Project Cost': 'Project Cost', 'Construction Commence': 'Construction Commence', 'Construction Complete': 'Construction Complete', 'Photo': 'Photo', 'Street': 'Street', });
lyr_SeniorsLiving_14.set('fieldAliases', {'fid': 'fid', 'Year': 'Year', 'Category': 'Category', 'Project': 'Project', 'Entrant': 'Entrant', 'Address': 'Address', 'lat': 'lat', 'lon': 'lon', 'Lot Capacity': 'Lot Capacity', 'Townhouses': 'Townhouses', 'Apartments': 'Apartments', 'Social/Affordable Dwellings': 'Social/Affordable Dwellings', 'Project Cost': 'Project Cost', 'Construction Commence': 'Construction Commence', 'Construction Complete': 'Construction Complete', 'Photo': 'Photo', 'Street': 'Street', });
lyr_SocialCommunityInfrastructure_15.set('fieldAliases', {'fid': 'fid', 'Year': 'Year', 'Category': 'Category', 'Project': 'Project', 'Entrant': 'Entrant', 'Address': 'Address', 'lat': 'lat', 'lon': 'lon', 'Lot Capacity': 'Lot Capacity', 'Townhouses': 'Townhouses', 'Apartments': 'Apartments', 'Social/Affordable Dwellings': 'Social/Affordable Dwellings', 'Project Cost': 'Project Cost', 'Construction Commence': 'Construction Commence', 'Construction Complete': 'Construction Complete', 'Photo': 'Photo', 'Street': 'Street', });
lyr_Sustainability_16.set('fieldAliases', {'fid': 'fid', 'Year': 'Year', 'Category': 'Category', 'Project': 'Project', 'Entrant': 'Entrant', 'Address': 'Address', 'lat': 'lat', 'lon': 'lon', 'Lot Capacity': 'Lot Capacity', 'Townhouses': 'Townhouses', 'Apartments': 'Apartments', 'Social/Affordable Dwellings': 'Social/Affordable Dwellings', 'Project Cost': 'Project Cost', 'Construction Commence': 'Construction Commence', 'Construction Complete': 'Construction Complete', 'Photo': 'Photo', 'Street': 'Street', });
lyr_UrbanRenewal_17.set('fieldAliases', {'fid': 'fid', 'Year': 'Year', 'Category': 'Category', 'Project': 'Project', 'Entrant': 'Entrant', 'Address': 'Address', 'lat': 'lat', 'lon': 'lon', 'Lot Capacity': 'Lot Capacity', 'Townhouses': 'Townhouses', 'Apartments': 'Apartments', 'Social/Affordable Dwellings': 'Social/Affordable Dwellings', 'Project Cost': 'Project Cost', 'Construction Commence': 'Construction Commence', 'Construction Complete': 'Construction Complete', 'Photo': 'Photo', 'Street': 'Street', });
lyr_LGA_2.set('fieldImages', {'LGA': 'TextEdit', });
lyr_Suburbs_3.set('fieldImages', {'Suburb': 'TextEdit', });
lyr_AffordableHousing_4.set('fieldImages', {'fid': 'TextEdit', 'Year': 'Range', 'Category': '', 'Project': '', 'Entrant': '', 'Address': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'Lot Capacity': 'TextEdit', 'Townhouses': 'TextEdit', 'Apartments': 'Range', 'Social/Affordable Dwellings': 'TextEdit', 'Project Cost': 'TextEdit', 'Construction Commence': 'TextEdit', 'Construction Complete': 'TextEdit', 'Photo': '', 'Street': '', });
lyr_ApartmentsHighRise_5.set('fieldImages', {'fid': 'TextEdit', 'Year': 'Range', 'Category': '', 'Project': '', 'Entrant': '', 'Address': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'Lot Capacity': 'TextEdit', 'Townhouses': 'TextEdit', 'Apartments': 'Range', 'Social/Affordable Dwellings': 'TextEdit', 'Project Cost': 'TextEdit', 'Construction Commence': 'TextEdit', 'Construction Complete': 'TextEdit', 'Photo': '', 'Street': '', });
lyr_ApartmentsMidRise_6.set('fieldImages', {'fid': 'TextEdit', 'Year': 'Range', 'Category': '', 'Project': '', 'Entrant': '', 'Address': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'Lot Capacity': 'TextEdit', 'Townhouses': 'TextEdit', 'Apartments': 'Range', 'Social/Affordable Dwellings': 'TextEdit', 'Project Cost': 'TextEdit', 'Construction Commence': 'TextEdit', 'Construction Complete': 'TextEdit', 'Photo': '', 'Street': '', });
lyr_BoutiqueDevelopment_7.set('fieldImages', {'fid': 'TextEdit', 'Year': 'Range', 'Category': '', 'Project': '', 'Entrant': '', 'Address': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'Lot Capacity': 'TextEdit', 'Townhouses': 'TextEdit', 'Apartments': 'Range', 'Social/Affordable Dwellings': 'TextEdit', 'Project Cost': 'TextEdit', 'Construction Commence': 'TextEdit', 'Construction Complete': 'TextEdit', 'Photo': '', 'Street': '', });
lyr_Design_8.set('fieldImages', {'fid': 'TextEdit', 'Year': 'Range', 'Category': '', 'Project': '', 'Entrant': '', 'Address': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'Lot Capacity': 'TextEdit', 'Townhouses': 'TextEdit', 'Apartments': 'Range', 'Social/Affordable Dwellings': 'TextEdit', 'Project Cost': 'TextEdit', 'Construction Commence': 'TextEdit', 'Construction Complete': 'TextEdit', 'Photo': '', 'Street': '', });
lyr_JudgesAward_9.set('fieldImages', {'fid': 'TextEdit', 'Year': 'DateTime', 'Category': 'TextEdit', 'Project': 'TextEdit', 'Entrant': 'TextEdit', 'Address': 'TextEdit', 'lat': 'Hidden', 'lon': 'Hidden', 'Lot Capacity': 'TextEdit', 'Townhouses': 'TextEdit', 'Apartments': 'Range', 'Social/Affordable Dwellings': 'TextEdit', 'Project Cost': 'TextEdit', 'Construction Commence': 'TextEdit', 'Construction Complete': 'TextEdit', 'Photo': '', 'Street': '', });
lyr_Marketing_10.set('fieldImages', {'fid': 'TextEdit', 'Year': 'Range', 'Category': '', 'Project': '', 'Entrant': '', 'Address': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'Lot Capacity': 'TextEdit', 'Townhouses': 'TextEdit', 'Apartments': 'Range', 'Social/Affordable Dwellings': 'TextEdit', 'Project Cost': 'TextEdit', 'Construction Commence': 'TextEdit', 'Construction Complete': 'TextEdit', 'Photo': '', 'Street': '', });
lyr_ProjectoftheYear_11.set('fieldImages', {'fid': 'TextEdit', 'Year': 'Range', 'Category': '', 'Project': '', 'Entrant': '', 'Address': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'Lot Capacity': 'TextEdit', 'Townhouses': 'TextEdit', 'Apartments': 'Range', 'Social/Affordable Dwellings': 'TextEdit', 'Project Cost': 'TextEdit', 'Construction Commence': 'TextEdit', 'Construction Complete': 'TextEdit', 'Photo': '', 'Street': '', });
lyr_ResidentialMasterplannedCommunity_12.set('fieldImages', {'fid': 'TextEdit', 'Year': 'Range', 'Category': '', 'Project': '', 'Entrant': '', 'Address': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'Lot Capacity': 'TextEdit', 'Townhouses': 'TextEdit', 'Apartments': 'Range', 'Social/Affordable Dwellings': 'TextEdit', 'Project Cost': 'TextEdit', 'Construction Commence': 'TextEdit', 'Construction Complete': 'TextEdit', 'Photo': '', 'Street': '', });
lyr_ResidentialSubdivision_13.set('fieldImages', {'fid': 'TextEdit', 'Year': 'Range', 'Category': '', 'Project': '', 'Entrant': '', 'Address': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'Lot Capacity': 'TextEdit', 'Townhouses': 'TextEdit', 'Apartments': 'Range', 'Social/Affordable Dwellings': 'TextEdit', 'Project Cost': 'TextEdit', 'Construction Commence': 'TextEdit', 'Construction Complete': 'TextEdit', 'Photo': '', 'Street': '', });
lyr_SeniorsLiving_14.set('fieldImages', {'fid': 'TextEdit', 'Year': 'Range', 'Category': '', 'Project': '', 'Entrant': '', 'Address': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'Lot Capacity': 'TextEdit', 'Townhouses': 'TextEdit', 'Apartments': 'Range', 'Social/Affordable Dwellings': 'TextEdit', 'Project Cost': 'TextEdit', 'Construction Commence': 'TextEdit', 'Construction Complete': 'TextEdit', 'Photo': '', 'Street': '', });
lyr_SocialCommunityInfrastructure_15.set('fieldImages', {'fid': 'TextEdit', 'Year': 'Range', 'Category': '', 'Project': '', 'Entrant': '', 'Address': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'Lot Capacity': 'TextEdit', 'Townhouses': 'TextEdit', 'Apartments': 'Range', 'Social/Affordable Dwellings': 'TextEdit', 'Project Cost': 'TextEdit', 'Construction Commence': 'TextEdit', 'Construction Complete': 'TextEdit', 'Photo': '', 'Street': '', });
lyr_Sustainability_16.set('fieldImages', {'fid': 'TextEdit', 'Year': 'Range', 'Category': '', 'Project': '', 'Entrant': '', 'Address': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'Lot Capacity': 'TextEdit', 'Townhouses': 'TextEdit', 'Apartments': 'Range', 'Social/Affordable Dwellings': 'TextEdit', 'Project Cost': 'TextEdit', 'Construction Commence': 'TextEdit', 'Construction Complete': 'TextEdit', 'Photo': '', 'Street': '', });
lyr_UrbanRenewal_17.set('fieldImages', {'fid': 'TextEdit', 'Year': 'Range', 'Category': '', 'Project': '', 'Entrant': '', 'Address': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'Lot Capacity': 'TextEdit', 'Townhouses': 'TextEdit', 'Apartments': 'Range', 'Social/Affordable Dwellings': 'TextEdit', 'Project Cost': 'TextEdit', 'Construction Commence': 'TextEdit', 'Construction Complete': 'TextEdit', 'Photo': '', 'Street': '', });
lyr_LGA_2.set('fieldLabels', {'LGA': 'no label', });
lyr_Suburbs_3.set('fieldLabels', {'Suburb': 'no label', });
lyr_AffordableHousing_4.set('fieldLabels', {'fid': 'hidden field', 'Year': 'inline label - visible with data', 'Category': 'hidden field', 'Project': 'inline label - visible with data', 'Entrant': 'inline label - visible with data', 'Address': 'inline label - visible with data', 'lat': 'hidden field', 'lon': 'hidden field', 'Lot Capacity': 'inline label - visible with data', 'Townhouses': 'inline label - visible with data', 'Apartments': 'inline label - visible with data', 'Social/Affordable Dwellings': 'inline label - visible with data', 'Project Cost': 'inline label - visible with data', 'Construction Commence': 'inline label - visible with data', 'Construction Complete': 'inline label - visible with data', 'Photo': 'no label', 'Street': 'no label', });
lyr_ApartmentsHighRise_5.set('fieldLabels', {'fid': 'hidden field', 'Year': 'inline label - visible with data', 'Category': 'hidden field', 'Project': 'inline label - visible with data', 'Entrant': 'inline label - visible with data', 'Address': 'inline label - visible with data', 'lat': 'hidden field', 'lon': 'hidden field', 'Lot Capacity': 'inline label - visible with data', 'Townhouses': 'inline label - visible with data', 'Apartments': 'inline label - visible with data', 'Social/Affordable Dwellings': 'inline label - visible with data', 'Project Cost': 'inline label - visible with data', 'Construction Commence': 'inline label - visible with data', 'Construction Complete': 'inline label - visible with data', 'Photo': 'no label', 'Street': 'no label', });
lyr_ApartmentsMidRise_6.set('fieldLabels', {'fid': 'hidden field', 'Year': 'inline label - visible with data', 'Category': 'hidden field', 'Project': 'inline label - visible with data', 'Entrant': 'inline label - visible with data', 'Address': 'inline label - visible with data', 'lat': 'hidden field', 'lon': 'hidden field', 'Lot Capacity': 'inline label - visible with data', 'Townhouses': 'inline label - visible with data', 'Apartments': 'inline label - visible with data', 'Social/Affordable Dwellings': 'inline label - visible with data', 'Project Cost': 'inline label - visible with data', 'Construction Commence': 'inline label - visible with data', 'Construction Complete': 'inline label - visible with data', 'Photo': 'no label', 'Street': 'no label', });
lyr_BoutiqueDevelopment_7.set('fieldLabels', {'fid': 'hidden field', 'Year': 'inline label - visible with data', 'Category': 'hidden field', 'Project': 'inline label - visible with data', 'Entrant': 'inline label - visible with data', 'Address': 'inline label - visible with data', 'lat': 'hidden field', 'lon': 'hidden field', 'Lot Capacity': 'inline label - visible with data', 'Townhouses': 'inline label - visible with data', 'Apartments': 'inline label - visible with data', 'Social/Affordable Dwellings': 'inline label - visible with data', 'Project Cost': 'inline label - visible with data', 'Construction Commence': 'inline label - visible with data', 'Construction Complete': 'inline label - visible with data', 'Photo': 'no label', 'Street': 'no label', });
lyr_Design_8.set('fieldLabels', {'fid': 'hidden field', 'Year': 'inline label - visible with data', 'Category': 'hidden field', 'Project': 'inline label - visible with data', 'Entrant': 'inline label - visible with data', 'Address': 'inline label - visible with data', 'lat': 'hidden field', 'lon': 'hidden field', 'Lot Capacity': 'inline label - visible with data', 'Townhouses': 'inline label - visible with data', 'Apartments': 'inline label - visible with data', 'Social/Affordable Dwellings': 'inline label - visible with data', 'Project Cost': 'inline label - visible with data', 'Construction Commence': 'inline label - visible with data', 'Construction Complete': 'inline label - visible with data', 'Photo': 'no label', 'Street': 'no label', });
lyr_JudgesAward_9.set('fieldLabels', {'fid': 'hidden field', 'Year': 'inline label - visible with data', 'Category': 'hidden field', 'Project': 'inline label - visible with data', 'Entrant': 'inline label - visible with data', 'Address': 'inline label - visible with data', 'Lot Capacity': 'inline label - visible with data', 'Townhouses': 'inline label - visible with data', 'Apartments': 'inline label - visible with data', 'Social/Affordable Dwellings': 'inline label - visible with data', 'Project Cost': 'inline label - visible with data', 'Construction Commence': 'inline label - visible with data', 'Construction Complete': 'inline label - visible with data', 'Photo': 'no label', 'Street': 'no label', });
lyr_Marketing_10.set('fieldLabels', {'fid': 'hidden field', 'Year': 'inline label - visible with data', 'Category': 'hidden field', 'Project': 'inline label - visible with data', 'Entrant': 'inline label - visible with data', 'Address': 'inline label - visible with data', 'lat': 'hidden field', 'lon': 'hidden field', 'Lot Capacity': 'inline label - visible with data', 'Townhouses': 'inline label - visible with data', 'Apartments': 'inline label - visible with data', 'Social/Affordable Dwellings': 'inline label - visible with data', 'Project Cost': 'inline label - visible with data', 'Construction Commence': 'inline label - visible with data', 'Construction Complete': 'inline label - visible with data', 'Photo': 'no label', 'Street': 'no label', });
lyr_ProjectoftheYear_11.set('fieldLabels', {'fid': 'hidden field', 'Year': 'inline label - visible with data', 'Category': 'hidden field', 'Project': 'inline label - visible with data', 'Entrant': 'inline label - visible with data', 'Address': 'inline label - visible with data', 'lat': 'hidden field', 'lon': 'hidden field', 'Lot Capacity': 'inline label - visible with data', 'Townhouses': 'inline label - visible with data', 'Apartments': 'inline label - visible with data', 'Social/Affordable Dwellings': 'inline label - visible with data', 'Project Cost': 'inline label - visible with data', 'Construction Commence': 'inline label - visible with data', 'Construction Complete': 'inline label - visible with data', 'Photo': 'no label', 'Street': 'no label', });
lyr_ResidentialMasterplannedCommunity_12.set('fieldLabels', {'fid': 'hidden field', 'Year': 'inline label - visible with data', 'Category': 'hidden field', 'Project': 'inline label - visible with data', 'Entrant': 'inline label - visible with data', 'Address': 'inline label - visible with data', 'lat': 'hidden field', 'lon': 'hidden field', 'Lot Capacity': 'inline label - visible with data', 'Townhouses': 'inline label - visible with data', 'Apartments': 'inline label - visible with data', 'Social/Affordable Dwellings': 'inline label - visible with data', 'Project Cost': 'inline label - visible with data', 'Construction Commence': 'inline label - visible with data', 'Construction Complete': 'inline label - visible with data', 'Photo': 'no label', 'Street': 'no label', });
lyr_ResidentialSubdivision_13.set('fieldLabels', {'fid': 'hidden field', 'Year': 'inline label - visible with data', 'Category': 'hidden field', 'Project': 'inline label - visible with data', 'Entrant': 'inline label - visible with data', 'Address': 'inline label - visible with data', 'lat': 'hidden field', 'lon': 'hidden field', 'Lot Capacity': 'inline label - visible with data', 'Townhouses': 'inline label - visible with data', 'Apartments': 'inline label - visible with data', 'Social/Affordable Dwellings': 'inline label - visible with data', 'Project Cost': 'inline label - visible with data', 'Construction Commence': 'inline label - visible with data', 'Construction Complete': 'inline label - visible with data', 'Photo': 'no label', 'Street': 'no label', });
lyr_SeniorsLiving_14.set('fieldLabels', {'fid': 'hidden field', 'Year': 'inline label - visible with data', 'Category': 'hidden field', 'Project': 'inline label - visible with data', 'Entrant': 'inline label - visible with data', 'Address': 'inline label - visible with data', 'lat': 'hidden field', 'lon': 'hidden field', 'Lot Capacity': 'inline label - visible with data', 'Townhouses': 'inline label - visible with data', 'Apartments': 'inline label - visible with data', 'Social/Affordable Dwellings': 'inline label - visible with data', 'Project Cost': 'inline label - visible with data', 'Construction Commence': 'inline label - visible with data', 'Construction Complete': 'inline label - visible with data', 'Photo': 'no label', 'Street': 'no label', });
lyr_SocialCommunityInfrastructure_15.set('fieldLabels', {'fid': 'hidden field', 'Year': 'inline label - visible with data', 'Category': 'hidden field', 'Project': 'inline label - visible with data', 'Entrant': 'inline label - visible with data', 'Address': 'inline label - visible with data', 'lat': 'hidden field', 'lon': 'hidden field', 'Lot Capacity': 'inline label - visible with data', 'Townhouses': 'inline label - visible with data', 'Apartments': 'inline label - visible with data', 'Social/Affordable Dwellings': 'inline label - visible with data', 'Project Cost': 'inline label - visible with data', 'Construction Commence': 'inline label - visible with data', 'Construction Complete': 'inline label - visible with data', 'Photo': 'no label', 'Street': 'no label', });
lyr_Sustainability_16.set('fieldLabels', {'fid': 'hidden field', 'Year': 'inline label - visible with data', 'Category': 'hidden field', 'Project': 'inline label - visible with data', 'Entrant': 'inline label - visible with data', 'Address': 'inline label - visible with data', 'lat': 'hidden field', 'lon': 'hidden field', 'Lot Capacity': 'inline label - visible with data', 'Townhouses': 'inline label - visible with data', 'Apartments': 'inline label - visible with data', 'Social/Affordable Dwellings': 'inline label - visible with data', 'Project Cost': 'inline label - visible with data', 'Construction Commence': 'inline label - visible with data', 'Construction Complete': 'inline label - visible with data', 'Photo': 'no label', 'Street': 'no label', });
lyr_UrbanRenewal_17.set('fieldLabels', {'fid': 'hidden field', 'Year': 'inline label - visible with data', 'Category': 'hidden field', 'Project': 'inline label - visible with data', 'Entrant': 'inline label - visible with data', 'Address': 'inline label - visible with data', 'lat': 'hidden field', 'lon': 'hidden field', 'Lot Capacity': 'inline label - visible with data', 'Townhouses': 'inline label - visible with data', 'Apartments': 'inline label - visible with data', 'Social/Affordable Dwellings': 'inline label - visible with data', 'Project Cost': 'inline label - visible with data', 'Construction Commence': 'inline label - visible with data', 'Construction Complete': 'inline label - visible with data', 'Photo': 'no label', 'Street': 'no label', });
lyr_UrbanRenewal_17.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});