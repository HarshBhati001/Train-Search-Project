package com.harsh.Train.controller;


import com.harsh.Train.entity.Station;
import com.harsh.Train.entity.Train;
import com.harsh.Train.entity.TrainSchedule;
import com.harsh.Train.repo.StationRepository;
import com.harsh.Train.repo.TrainRepository;
import com.harsh.Train.repo.TrainScheduleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/test")
public class Test {

    @Autowired
    StationRepository stationRepository;

    @Autowired
    TrainRepository trainRepository;


    @Autowired
    TrainScheduleRepository trainScheduleRepository;

    @GetMapping
    public void test()
    {
        Station delhi=new Station(null,"New Delhi","NDLS");
        Station mumbai=new Station(null,"Mumbai central","CST");
        Station kolkata=new Station(null,"Kolkata","KOAA");
        Station chennai=new Station(null,"Chennai central","MAS");

        stationRepository.saveAll(List.of(delhi,mumbai,chennai,kolkata));

        Train rajdhani=new Train(null,"Rajdhani Express","12306",null);
        Train durunto=new Train(null,"Durunto Express","02260",null);
        Train shatabdi=new Train(null,"Shatabdi Express","12043",null);


        trainRepository.saveAll(List.of(rajdhani,durunto,shatabdi));

        TrainSchedule sc1=new TrainSchedule(null,rajdhani,delhi,mumbai,"6:00","14:00");
        TrainSchedule sc2=new TrainSchedule(null,durunto,mumbai,kolkata,"8:00","21:00");
        TrainSchedule sc3=new TrainSchedule(null,shatabdi,kolkata,chennai,"11:30","19:00");

        trainScheduleRepository.saveAll(List.of(sc1,sc2,sc3));


        System.out.println("Data Inserted in Database");
    }
}
