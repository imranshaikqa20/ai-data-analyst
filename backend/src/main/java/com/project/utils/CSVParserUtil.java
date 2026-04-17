package com.project.utils;
import org.apache.commons.csv.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.*;
import java.util.*;

public class CSVParserUtil {
    public static List<Map<String,String>> parseCSV(MultipartFile file){
        List<Map<String,String>> data = new ArrayList<>();
        try(Reader reader = new InputStreamReader(file.getInputStream());
            CSVParser parser = new CSVParser(reader, CSVFormat.DEFAULT.withFirstRecordAsHeader())) {
            for(CSVRecord record: parser){
                data.add(record.toMap());
            }
        } catch(Exception e){ e.printStackTrace(); }
        return data;
    }
}
