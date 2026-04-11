package com.hypo.appstoreprice.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * React SPA 路由转发
 */
@Controller
public class SpaController {

    /**
     * 详情路由刷新时转发到 React 入口页
     *
     * @return index
     */
    @GetMapping("/detail/{appId:[^.]+}")
    public String detail() {
        return "forward:/index.html";
    }
}
